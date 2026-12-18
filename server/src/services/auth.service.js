import crypto from "crypto";
import { User } from "../models/User.js";
import { RefreshToken } from "../models/RefreshToken.js";
import { createTokens, hashToken } from "../utils/tokens.js";

export async function loginUser(email, password) {
  const user = await User.findOne({
    email: email.toLowerCase().trim(),
  }).select("+password");

  if (!user || user.status !== "active") {
    throw new Error("Invalid email or password");
  }

  const isMatch = await user.comparePassword(password);

  if (!isMatch) {
    throw new Error("Invalid email or password");
  }

  if (user.role === "outlet_manager" && user.outlet) {
    // Check that the assigned outlet is still active.
    const { Outlet } = await import("../models/Outlet.js");
    const outlet = await Outlet.findOne({
      _id: user.outlet,
      status: "active",
    });

    if (!outlet) {
      throw new Error("Assigned outlet is unavailable");
    }
  }

  return { user, tokens: await createTokens(user) };
}

export async function refreshUserSession(rawToken) {
  const oldHash = hashToken(rawToken);
  const existing = await RefreshToken.findOne({ tokenHash: oldHash });

  if (!existing) {
    throw new Error("Invalid refresh token");
  }

  if (existing.revokedAt) {
    // Reuse detected: revoke all active sessions in this token family.
    await RefreshToken.updateMany(
      { familyId: existing.familyId, revokedAt: null },
      { $set: { revokedAt: new Date() } },
    );

    throw new Error("Refresh token reuse detected");
  }

  if (existing.expiresAt <= new Date()) {
    await RefreshToken.updateOne(
      { _id: existing._id, revokedAt: null },
      { $set: { revokedAt: new Date() } },
    );

    throw new Error("Refresh token expired");
  }

  // Only one request can claim this refresh token.
  const claimed = await RefreshToken.findOneAndUpdate(
    {
      _id: existing._id,
      revokedAt: null,
      expiresAt: { $gt: new Date() },
    },
    { $set: { revokedAt: new Date() } },
    { new: true },
  );

  if (!claimed) {
    await RefreshToken.updateMany(
      { familyId: existing.familyId, revokedAt: null },
      { $set: { revokedAt: new Date() } },
    );

    throw new Error("Refresh token already used");
  }

  const user = await User.findById(existing.userId);

  if (!user || user.status !== "active") {
    await RefreshToken.updateMany(
      { familyId: existing.familyId, revokedAt: null },
      { $set: { revokedAt: new Date() } },
    );

    throw new Error("Account unavailable");
  }

  const tokens = await createTokens(user, existing.familyId);

  await RefreshToken.updateOne(
    { _id: claimed._id },
    { $set: { replacedByHash: tokens.tokenHash } },
  );

  return { user, tokens };
}

export async function logoutUser(rawToken) {
  if (!rawToken) return;

  const token = await RefreshToken.findOne({
    tokenHash: hashToken(rawToken),
  });

  if (!token) return;

  await RefreshToken.updateMany(
    { familyId: token.familyId, revokedAt: null },
    { $set: { revokedAt: new Date() } },
  );
}