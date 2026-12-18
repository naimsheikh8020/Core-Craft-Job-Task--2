
import { Router } from "express";

import {
  createTransfer,
  getTransfers,
  getTransferById,
  dispatchTransfer,
  receiveTransfer,
} from "../controllers/transfer.controller.js";

import { authenticate, allowRoles } from "../middlewares/auth.middleware.js";

const router = Router();

router.use(authenticate);

router.get("/", allowRoles("owner", "outlet_manager"), getTransfers);

router.get("/:id", allowRoles("owner", "outlet_manager"), getTransferById);

router.post("/", allowRoles("owner"), createTransfer);

router.patch("/:id/dispatch", allowRoles("owner"), dispatchTransfer);

router.patch(
  "/:id/receive",
  allowRoles("owner", "outlet_manager"),
  receiveTransfer
);

export default router;
