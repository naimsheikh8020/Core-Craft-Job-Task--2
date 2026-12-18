
import mongoose from "mongoose";

import { Inventory } from "../models/Inventory.js";
import { Product } from "../models/Product.js";
import { Outlet } from "../models/Outlet.js";
import { StockMovement } from "../models/StockMovement.js";

function createError(message, statusCode) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

function getUserId(user) {
  return user.id || user.sub;
}

function getInventoryStatus(available, reorderLevel) {
  if (available <= 0) return "out-of-stock";
  if (available <= reorderLevel) return "low-stock";
  return "in-stock";
}

function formatInventory(record) {
  const product = record.productId;
  const location = record.locationId;

  const variant = product.variants.find(
    (item) => item._id.toString() === record.variantId.toString(),
  );

  if (!variant) return null;

  const available = Math.max(0, record.onHand - record.reserved);


  return {
    id: record._id.toString(),

    productId: product._id.toString(),
    productName: product.name,
    category: product.category,

    variantId: variant._id.toString(),
    variant: `${variant.color} / ${variant.size}`,
    color: variant.color,
    size: variant.size,
    sku: variant.sku,

    locationId: location._id.toString(),
    locationName: location.name,
    locationCode: location.code,
    locationType: location.code.startsWith("WH-")
      ? "warehouse"
      : "outlet",

    onHand: record.onHand,
    reserved: record.reserved,
    available,
    incoming: 0,

    reorderLevel: variant.reorderLevel,
    status: getInventoryStatus(available, variant.reorderLevel),
  };

}

export async function getInventory(user, filters = {}) {
  const query = {};

  if (user.role === "outlet_manager") {
    if (!user.outletId) {
      throw createError("No outlet assigned to this manager", 403);
    }

    query.locationId = user.outletId;
  } else if (filters.locationId) {
    if (!mongoose.isValidObjectId(filters.locationId)) {
      throw createError("Invalid location ID", 400);
    }

    query.locationId = filters.locationId;
  }

  const records = await Inventory.find(query)
    .populate({
      path: "productId",
      select: "name category variants status",
    })
    .populate({
      path: "locationId",
      select: "name code status",
    })
    .sort({ updatedAt: -1 })
    .lean();

  let result = records
    .filter(
      (record) =>
        record.productId &&
        record.locationId &&
        record.productId.status === "active",
    )
    .map(formatInventory)
    .filter(Boolean);

  if (filters.search) {
    const search = filters.search.trim().toLowerCase();

    result = result.filter(
      (item) =>
        item.productName.toLowerCase().includes(search) ||
        item.sku.toLowerCase().includes(search),
    );
  }

  if (filters.category) {
    result = result.filter(
      (item) => item.category === filters.category,
    );
  }

  if (filters.status) {
    result = result.filter(
      (item) => item.status === filters.status,
    );
  }

  return result;
}

export async function getInventoryStats(user) {
  const inventory = await getInventory(user);

  return {
    totalUnits: inventory.reduce(
      (total, item) => total + item.onHand,
      0,
    ),

    lowStock: inventory.filter(
      (item) => item.status === "low-stock",
    ).length,

    outOfStock: inventory.filter(
      (item) => item.status === "out-of-stock",
    ).length,

    totalRecords: inventory.length,

    stockInTransit: 0,
  };
}

export async function getLowStock(user) {
  const inventory = await getInventory(user);

  return inventory.filter(
    (item) =>
      item.status === "low-stock" ||
      item.status === "out-of-stock",
  );
}

export async function getInventoryById(inventoryId, user) {
  if (!mongoose.isValidObjectId(inventoryId)) {
    throw createError("Invalid inventory ID", 400);
  }

  const query = { _id: inventoryId };

  if (user.role === "outlet_manager") {
    if (!user.outletId) {
      throw createError("No outlet assigned to this manager", 403);
    }

    query.locationId = user.outletId;
  }

  const record = await Inventory.findOne(query)
    .populate({
      path: "productId",
      select: "name category variants status",
    })
    .populate({
      path: "locationId",
      select: "name code status",
    })
    .lean();

  if (!record || !record.productId || !record.locationId) {
    throw createError("Inventory record not found", 404);
  }

  const result = formatInventory(record);

  if (!result) {
    throw createError("Product variant not found", 404);
  }

  return result;
}

export async function getStockMovements(user, filters = {}) {
  const query = {};

  if (user.role === "outlet_manager") {
    if (!user.outletId) {
      throw createError("No outlet assigned to this manager", 403);
    }

    query.locationId = user.outletId;
  } else if (filters.locationId) {
    if (!mongoose.isValidObjectId(filters.locationId)) {
      throw createError("Invalid location ID", 400);
    }

    query.locationId = filters.locationId;
  }

  const movements = await StockMovement.find(query)
    .populate("productId", "name")
    .populate("locationId", "name code")
    .populate("performedBy", "fullName")
    .sort({ createdAt: -1 })
    .limit(50)
    .lean();

  return movements.map((movement) => ({
    id: movement._id,
    productName: movement.productId?.name ?? "Unknown product",
    location: movement.locationId?.name ?? "Unknown location",
    type: movement.type,
    quantity: movement.quantity,
    referenceType: movement.referenceType,
    referenceId: movement.referenceId,
    performedBy: movement.performedBy?.fullName ?? "Unknown user",
    note: movement.note,
    createdAt: movement.createdAt,
  }));
}

export async function adjustInventory(data, user) {
  const {
    productId,
    variantId,
    locationId,
    quantityChange,
    note,
  } = data;

  if (
    !mongoose.isValidObjectId(productId) ||
    !mongoose.isValidObjectId(variantId) ||
    !mongoose.isValidObjectId(locationId)
  ) {
    throw createError("Invalid product, variant or location ID", 400);
  }

  if (
    !Number.isInteger(quantityChange) ||
    quantityChange === 0
  ) {
    throw createError("Quantity change must be a non-zero integer", 400);
  }

  if (!note?.trim()) {
    throw createError("Adjustment reason is required", 400);
  }

  const session = await mongoose.startSession();

  try {
    let updatedInventory;

    await session.withTransaction(async () => {
      const product = await Product.findOne({
        _id: productId,
        "variants._id": variantId,
        status: "active",
      }).session(session);

      if (!product) {
        throw createError("Active product variant not found", 404);
      }

      const outlet = await Outlet.findOne({
        _id: locationId,
        status: "active",
      }).session(session);

      if (!outlet) {
        throw createError("Active location not found", 404);
      }

      let inventory = await Inventory.findOne({
        productId,
        variantId,
        locationId,
      }).session(session);

      if (!inventory) {
        inventory = await Inventory.create(
          [
            {
              productId,
              variantId,
              locationId,
              onHand: 0,
              reserved: 0,
            },
          ],
          { session },
        ).then((records) => records[0]);
      }

      // Prevent stock from falling below reserved quantity.
      updatedInventory = await Inventory.findOneAndUpdate(
        {
          _id: inventory._id,
          $expr: {
            $gte: [
              { $add: ["$onHand", quantityChange] },
              "$reserved",
            ],
          },
        },
        {
          $inc: { onHand: quantityChange },
        },
        {
          new: true,
          session,
        },
      );

      if (!updatedInventory) {
        throw createError(
          "Adjustment would make stock lower than reserved quantity",
          409,
        );
      }

      await StockMovement.create(
        [
          {
            productId,
            variantId,
            locationId,
            type: "adjustment",
            quantity: quantityChange,
            referenceType: "adjustment",
            performedBy: getUserId(user),
            note: note.trim(),
          },
        ],
        { session },
      );
    });

    return {
      message: "Inventory adjusted successfully",
      inventory: updatedInventory,
    };
  } finally {
    await session.endSession();
  }
}
