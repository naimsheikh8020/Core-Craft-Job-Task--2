
import { Router } from "express";

import {
  createOutlet,
  getOutlets,
} from "../controllers/outlet.controller.js";

import { authenticate } from "../middlewares/auth.middleware.js";
import { allowRoles } from "../middlewares/role.middleware.js";

const router = Router();

router.use(authenticate, allowRoles("owner"));

router.post("/", createOutlet);
router.get("/", getOutlets);
router.get("/stats", getOutletStats);


export default router;
