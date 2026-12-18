
import { User } from "../models/User.js";
import { Outlet } from "../models/Outlet.js";
import { RefreshToken } from "../models/RefreshToken.js";


export async function createManager(data) {
  const { fullName, email, password, outletId } = data;

  if (!fullName?.trim() || !email || !password) {
    const error = new Error(
      "Full name, email and password are required",
    );
    error.statusCode = 400;
    throw error;
  }

  if (password.length < 8) {
    const error = new Error("Password must be at least 8 characters");
    error.statusCode = 400;
    throw error;
  }

  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = await User.findOne({ email: normalizedEmail });

  if (existingUser) {
    const error = new Error("Email already exists");
    error.statusCode = 409;
    throw error;
  }

  let outlet = null;

  if (outletId) {
    outlet = await Outlet.findOne({
      _id: outletId,
      status: "active",
    });

    if (!outlet) {
      const error = new Error("Active outlet not found");
      error.statusCode = 404;
      throw error;
    }

    const assignedManager = await User.findOne({
      outlet: outlet._id,
      role: "outlet_manager",
      status: "active",
    });

    if (assignedManager) {
      const error = new Error(
        "This outlet already has an active manager",
      );
      error.statusCode = 409;
      throw error;
    }
  }

  const manager = await User.create({
    fullName: fullName.trim(),
    email: normalizedEmail,
    password,
    role: "outlet_manager",
    outlet: outlet?._id || null,
  });

  return User.findById(manager._id)
    .select("-password")
    .populate("outlet", "name code address");
}


export async function getManagers() {
  return User.find({ role: "outlet_manager" })
    .select("-password")
    .populate("outlet", "name code address")
    .sort({ createdAt: -1 });
}

export async function updateManagerStatus(managerId, status) {
  if (!["active", "inactive"].includes(status)) {
    const error = new Error("Invalid status");
    error.statusCode = 400;
    throw error;
  }

  const manager = await User.findOne({
    _id: managerId,
    role: "outlet_manager",
  });

  if (!manager) {
    const error = new Error("Manager not found");
    error.statusCode = 404;
    throw error;
  }

  manager.status = status;
  await manager.save();

  if (status === "inactive") {
    await RefreshToken.updateMany(
      { userId: manager._id, revokedAt: null },
      { $set: { revokedAt: new Date() } },
    );
  }

  return User.findById(manager._id)
    .select("-password")
    .populate("outlet", "name code address");
}



export async function assignManagerOutlet(managerId, outletId) {
  const manager = await User.findOne({
    _id: managerId,
    role: "outlet_manager",
  });

  if (!manager) {
    const error = new Error("Manager not found");
    error.statusCode = 404;
    throw error;
  }

  const outlet = await Outlet.findOne({
    _id: outletId,
    status: "active",
  });

  if (!outlet) {
    const error = new Error("Active outlet not found");
    error.statusCode = 404;
    throw error;
  }

  const assignedManager = await User.findOne({
    outlet: outlet._id,
    role: "outlet_manager",
    status: "active",
    _id: { $ne: manager._id },
  });

  if (assignedManager) {
    const error = new Error(
      "This outlet already has an active manager",
    );
    error.statusCode = 409;
    throw error;
  }

  manager.outlet = outlet._id;
  await manager.save();

  return User.findById(manager._id)
    .select("-password")
    .populate("outlet", "name code address contactNumber");
}
