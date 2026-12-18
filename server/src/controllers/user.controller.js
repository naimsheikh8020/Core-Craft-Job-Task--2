
import {
  createManager as createManagerService,
  getManagers as getManagersService,
  updateManagerStatus as updateManagerStatusService,
} from "../services/user.service.js";

import {
  assignManagerOutlet as assignManagerOutletService,
} from "../services/user.service.js";

export async function createManager(req, res) {
  try {
    const manager = await createManagerService(req.body);

    return res.status(201).json({
      message: "Outlet manager created successfully",
      manager,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      message: error.statusCode
        ? error.message
        : "Failed to create manager",
    });
  }
}

export async function getManagers(req, res) {
  try {
    const managers = await getManagersService();

    return res.status(200).json({ managers });
  } catch {
    return res.status(500).json({
      message: "Failed to fetch managers",
    });
  }
}

export async function updateManagerStatus(req, res) {
  try {
    const manager = await updateManagerStatusService(
      req.params.id,
      req.body.status,
    );

    return res.status(200).json({
      message: "Manager status updated successfully",
      manager,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      message: error.statusCode
        ? error.message
        : "Failed to update manager",
    });
  }
}



export async function assignManagerOutlet(req, res) {
  try {
    const { outletId } = req.body;

    if (!outletId) {
      return res.status(400).json({
        message: "Outlet ID is required",
      });
    }

    const manager = await assignManagerOutletService(
      req.params.id,
      outletId,
    );

    return res.status(200).json({
      message: "Outlet assigned successfully",
      manager,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      message: error.statusCode
        ? error.message
        : "Failed to assign outlet",
    });
  }
}
