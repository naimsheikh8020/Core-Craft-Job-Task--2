
import {
  createOutlet as createOutletService,
  getOutlets as getOutletsService,
  getOutletStats as getOutletStatsService,
  updateOutletStatus as updateOutletStatusService,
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


export async function getOutletStats(req, res) {
  try {
    const stats = await getOutletStatsService();

    return res.status(200).json({
      message: "Outlet statistics fetched successfully",
      stats,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to fetch outlet statistics",
    });
  }
}


export async function updateOutletStatus(req, res) {
  try {
    const outlet = await updateOutletStatusService(
      req.params.id,
      req.body.status,
    );

    return res.status(200).json({
      message: "Outlet status updated successfully",
      outlet,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      message: error.statusCode
        ? error.message
        : "Failed to update outlet status",
    });
  }
}