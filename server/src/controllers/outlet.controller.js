
import {
  createOutlet as createOutletService,
  getOutlets as getOutletsService,
} from "../services/outlet.service.js";

export async function createOutlet(req, res) {
  try {
    const outlet = await createOutletService(req.body);

    return res.status(201).json({
      message: "Outlet created successfully",
      outlet,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      message: error.statusCode
        ? error.message
        : "Failed to create outlet",
    });
  }
}

export async function getOutlets(req, res) {
  try {
    const outlets = await getOutletsService();

    return res.status(200).json({
      outlets,
    });
  } catch {
    return res.status(500).json({
      message: "Failed to fetch outlets",
    });
  }
}
