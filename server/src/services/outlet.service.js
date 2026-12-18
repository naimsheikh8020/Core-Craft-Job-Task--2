
import { Outlet } from "../models/Outlet.js";
import { User } from "../models/User.js";

export async function createOutlet(data) {
  const { name, code, address, contactNumber } = data;

  if (!name?.trim() || !code?.trim() || !address?.trim()) {
    const error = new Error(
      "Outlet name, outlet code and address are required",
    );
    error.statusCode = 400;
    throw error;
  }

  const normalizedCode = code.trim().toUpperCase();

  const existingOutlet = await Outlet.findOne({
    code: normalizedCode,
  });

  if (existingOutlet) {
    const error = new Error("Outlet code already exists");
    error.statusCode = 409;
    throw error;
  }

  return Outlet.create({
    name: name.trim(),
    code: normalizedCode,
    address: address.trim(),
    contactNumber: contactNumber?.trim() || null,
  });
}

export async function getOutlets() {
  return Outlet.find().sort({ createdAt: -1 });
}

export async function getOutletStats() {
  const [totalOutlets, activeOutlets, totalManagers] =
    await Promise.all([
      Outlet.countDocuments(),
      Outlet.countDocuments({ status: "active" }),
      User.countDocuments({ role: "outlet_manager" }),
    ]);

  return {
    totalOutlets,
    activeOutlets,
    totalManagers,
  };
}



export async function updateOutletStatus(outletId, status) {
  if (!["active", "inactive"].includes(status)) {
    const error = new Error("Invalid outlet status");
    error.statusCode = 400;
    throw error;
  }

  const outlet = await Outlet.findById(outletId);

  if (!outlet) {
    const error = new Error("Outlet not found");
    error.statusCode = 404;
    throw error;
  }

  outlet.status = status;

  await outlet.save();

  return outlet;
}