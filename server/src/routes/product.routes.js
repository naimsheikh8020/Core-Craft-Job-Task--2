
import { Router } from "express";

import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  updateProductStatus,
} from "../controllers/product.controller.js";

import { authenticate } from "../middlewares/auth.middleware.js";
import { allowRoles } from "../middlewares/role.middleware.js";

const router = Router();

router.use(authenticate);

router.get("/", allowRoles("owner", "outlet_manager"), getProducts);
router.get("/:id", allowRoles("owner", "outlet_manager"), getProductById);

router.post("/", allowRoles("owner"), createProduct);
router.patch("/:id", allowRoles("owner"), updateProduct);
router.patch("/:id/status", allowRoles("owner"), updateProductStatus);

export default router;
