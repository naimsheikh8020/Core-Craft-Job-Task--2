
import { Router } from "express";

import {
  getInventory,
  getInventoryStats,
  getLowStock,
  getInventoryById,
  getStockMovements,
  adjustInventory,
} from "../controllers/inventory.controller.js";

import { authenticate } from "../middlewares/auth.middleware.js";
import { allowRoles } from "../middlewares/role.middleware.js";

const router = Router();

router.use(authenticate);

router.get("/", allowRoles("owner", "outlet_manager"), getInventory);

router.get(
  "/stats",
  allowRoles("owner", "outlet_manager"),
  getInventoryStats,
);

router.get(
  "/low-stock",
  allowRoles("owner", "outlet_manager"),
  getLowStock,
);

// Only owners can view movement history.
router.get(
  "/movements",
  allowRoles("owner"),
  getStockMovements,
);

// Only owners can make manual stock corrections.
router.post(
  "/adjust",
  allowRoles("owner"),
  adjustInventory,
);

router.get(
  "/:id",
  allowRoles("owner", "outlet_manager"),
  getInventoryById,
);

export default router;
