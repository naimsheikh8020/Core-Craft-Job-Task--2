
import { Router } from "express";

import {
  createManager,
  getManagers,
  updateManagerStatus,
  assignManagerOutlet,
} from "../controllers/user.controller.js";

import { authenticate } from "../middlewares/auth.middleware.js";
import { allowRoles } from "../middlewares/role.middleware.js";

const router = Router();

// Only authenticated owners can manage users.
router.use(authenticate, allowRoles("owner"));

// Create a manager
router.post("/", createManager);

// Get all managers
router.get("/", getManagers);

// Activate or deactivate a manager
router.patch("/:id/status", updateManagerStatus);

// Assign or change a manager's outlet
router.patch("/:id/outlet", assignManagerOutlet);

export default router;
