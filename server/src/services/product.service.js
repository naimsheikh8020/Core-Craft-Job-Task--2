
import mongoose from "mongoose";
import { Product } from "../models/Product.js";

function createError(message, statusCode) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

function normalizeProductData(data) {
  const { name, category, description = "", variants } = data;

  if (!name?.trim() || !category?.trim()) {
    throw createError("Product name and category are required", 400);
  }

  if (!Array.isArray(variants) || variants.length === 0) {
    throw createError("At least one product variant is required", 400);
  }

  const normalizedVariants = variants.map((variant) => {
    const sku = variant.sku?.trim().toUpperCase();
    const color = variant.color?.trim();
    const size = variant.size?.trim();

    if (!sku || !color || !size) {
      throw createError(
        "Every variant needs a SKU, color and size",
        400,
      );
    }

    const costPrice = Number(variant.costPrice);
    const sellingPrice = Number(variant.sellingPrice);
    const reorderLevel = Number(variant.reorderLevel ?? 5);

    if (
      !Number.isFinite(costPrice) ||
      !Number.isFinite(sellingPrice) ||
      !Number.isFinite(reorderLevel) ||
      costPrice < 0 ||
      sellingPrice < 0 ||
      !Number.isInteger(reorderLevel) ||
      reorderLevel < 0
    ) {
      throw createError("Invalid variant price or reorder level", 400);
    }

    return {
      sku,
      color,
      size,
      costPrice,
      sellingPrice,
      reorderLevel,
    };
  });

  const skus = normalizedVariants.map((variant) => variant.sku);

  if (new Set(skus).size !== skus.length) {
    throw createError(
      "Duplicate SKU found in the submitted variants",
      409,
    );
  }

  return {
    name: name.trim(),
    category: category.trim(),
    description: description.trim(),
    variants: normalizedVariants,
  };
}

export async function createProduct(data) {
  const productData = normalizeProductData(data);

  const existingSku = await Product.findOne({
    "variants.sku": {
      $in: productData.variants.map((variant) => variant.sku),
    },
  });

  if (existingSku) {
    throw createError("One or more SKUs already exist", 409);
  }

  return Product.create(productData);
}

export async function getProducts(filters = {}) {
  const query = {};

  if (filters.status) {
    if (!["active", "inactive"].includes(filters.status)) {
      throw createError("Invalid product status", 400);
    }

    query.status = filters.status;
  }

  if (filters.category) {
    query.category = filters.category;
  }

  if (filters.search?.trim()) {
    const search = filters.search.trim();

    query.$or = [
      { name: { $regex: search, $options: "i" } },
      { category: { $regex: search, $options: "i" } },
      { "variants.sku": { $regex: search, $options: "i" } },
    ];
  }

  return Product.find(query).sort({ createdAt: -1 });
}

export async function getProductById(productId) {
  if (!mongoose.isValidObjectId(productId)) {
    throw createError("Invalid product ID", 400);
  }

  const product = await Product.findById(productId);

  if (!product) {
    throw createError("Product not found", 404);
  }

  return product;
}

// Only update product-level information here.
// Do not replace variants because inventory records reference variant IDs.
export async function updateProduct(productId, data) {
  if (!mongoose.isValidObjectId(productId)) {
    throw createError("Invalid product ID", 400);
  }

  const product = await Product.findById(productId);

  if (!product) {
    throw createError("Product not found", 404);
  }

  if ("variants" in data) {
    throw createError(
      "Variant changes must use a separate variant management operation",
      400,
    );
  }

  if ("name" in data) {
    if (typeof data.name !== "string" || !data.name.trim()) {
      throw createError("Product name is required", 400);
    }

    product.name = data.name.trim();
  }

  if ("category" in data) {
    if (typeof data.category !== "string" || !data.category.trim()) {
      throw createError("Product category is required", 400);
    }

    product.category = data.category.trim();
  }

  if ("description" in data) {
    if (typeof data.description !== "string") {
      throw createError("Invalid product description", 400);
    }

    product.description = data.description.trim();
  }

  await product.save();

  return product;
}

export async function updateProductStatus(productId, status) {
  if (!mongoose.isValidObjectId(productId)) {
    throw createError("Invalid product ID", 400);
  }

  if (!["active", "inactive"].includes(status)) {
    throw createError("Invalid product status", 400);
  }

  const product = await Product.findById(productId);

  if (!product) {
    throw createError("Product not found", 404);
  }

  product.status = status;
  await product.save();

  return product;
}
