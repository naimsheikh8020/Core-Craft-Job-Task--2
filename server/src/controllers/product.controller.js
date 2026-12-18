
import {
  createProduct as createProductService,
  getProducts as getProductsService,
  getProductById as getProductByIdService,
  updateProduct as updateProductService,
  updateProductStatus as updateProductStatusService,
} from "../services/product.service.js";

export async function createProduct(req, res) {
  try {
    const product = await createProductService(req.body);

    return res.status(201).json({
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      message: error.statusCode
        ? error.message
        : "Failed to create product",
    });
  }
}

export async function getProducts(req, res) {
  try {
    const products = await getProductsService(req.query);

    return res.status(200).json({
      message: "Products fetched successfully",
      products,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      message: error.message || "Failed to fetch products",
    });
  }
}

export async function getProductById(req, res) {
  try {
    const product = await getProductByIdService(req.params.id);

    return res.status(200).json({ product });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      message: error.message || "Failed to fetch product",
    });
  }
}

export async function updateProduct(req, res) {
  try {
    const product = await updateProductService(
      req.params.id,
      req.body,
    );

    return res.status(200).json({
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      message: error.message || "Failed to update product",
    });
  }
}

export async function updateProductStatus(req, res) {
  try {
    const product = await updateProductStatusService(
      req.params.id,
      req.body.status,
    );

    return res.status(200).json({
      message: "Product status updated successfully",
      product,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      message: error.message || "Failed to update product status",
    });
  }
}
