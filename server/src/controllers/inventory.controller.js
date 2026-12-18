
import {
  getInventory as getInventoryService,
  getInventoryStats as getInventoryStatsService,
  getLowStock as getLowStockService,
  getInventoryById as getInventoryByIdService,
  getStockMovements as getStockMovementsService,
  adjustInventory as adjustInventoryService,
} from "../services/inventory.service.js";

export async function getInventory(req, res) {
  try {
    const inventory = await getInventoryService(
      req.user,
      req.query,
    );

    return res.status(200).json({
      message: "Inventory fetched successfully",
      inventory,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      message: error.message || "Failed to fetch inventory",
    });
  }
}

export async function getInventoryStats(req, res) {
  try {
    const stats = await getInventoryStatsService(req.user);

    return res.status(200).json({ stats });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      message: error.message || "Failed to fetch inventory statistics",
    });
  }
}

export async function getLowStock(req, res) {
  try {
    const inventory = await getLowStockService(req.user);

    return res.status(200).json({ inventory });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      message: error.message || "Failed to fetch low stock",
    });
  }
}

export async function getInventoryById(req, res) {
  try {
    const inventory = await getInventoryByIdService(
      req.params.id,
      req.user,
    );

    return res.status(200).json({ inventory });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      message: error.message || "Failed to fetch inventory record",
    });
  }
}

export async function getStockMovements(req, res) {
  try {
    const movements = await getStockMovementsService(
      req.user,
      req.query,
    );

    return res.status(200).json({ movements });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      message: error.message || "Failed to fetch stock movements",
    });
  }
}

export async function adjustInventory(req, res) {
  try {
    const result = await adjustInventoryService(
      req.body,
      req.user,
    );

    return res.status(200).json(result);
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      message: error.message || "Failed to adjust inventory",
    });
  }
}
