import crypto from "crypto";
import jwt from "jsonwebtoken";
import { RefreshToken } from "../models/RefreshToken.js";

export function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export async function createTokens(user, familyId = crypto.randomUUID()) {
  const accessToken = jwt.sign(
    {
      sub: user._id.toString(),
      role: user.role,
      outletId: user.outlet?.toString() || null,
    },
    process.env.JWT_ACCESS_SECRET,
    {
      expiresIn: process.env.ACCESS_TOKEN_EXPIRES || "15m",
    },
  );

  const refreshToken = crypto.randomBytes(64).toString("hex");
  const tokenHash = hashToken(refreshToken);

  const days = Number(process.env.REFRESH_TOKEN_DAYS) || 7;

  await RefreshToken.create({
    userId: user._id,
    tokenHash,
    familyId,
    expiresAt: new Date(Date.now() + days * 86400000),
  });

  return { accessToken, refreshToken, tokenHash, familyId };
}