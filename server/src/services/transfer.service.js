
import mongoose from "mongoose";

import StockTransfer from "../models/StockTransfer.js";
import { Inventory } from "../models/Inventory.js";
import { StockMovement } from "../models/StockMovement.js";
import { Product } from "../models/Product.js";
import { Outlet } from "../models/Outlet.js";

function createError(message, statusCode = 400) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

function getUserId(user) {
  return user.id || user.sub;
}

function getOutletId(user) {
  return getId(user.outletId || user.outlet);
}

function getId(value) {
  if (!value) return null;
  return value._id?.toString() || value.id?.toString() || value.toString();
}

// OWNER: Create a transfer.
export async function createTransfer(data, user) {
  if (user.role !== "owner") {
    throw createError("Only the owner can create transfers.", 403);
  }

  const {
    productId,
    variantId,
    fromLocationId,
    toLocationId,
    quantity,
    note = "",
  } = data;

  // Validate IDs.
  if (
    !mongoose.isValidObjectId(productId) ||
    !mongoose.isValidObjectId(variantId) ||
    !mongoose.isValidObjectId(fromLocationId) ||
    !mongoose.isValidObjectId(toLocationId)
  ) {
    throw createError("Invalid product, variant or location ID.");
  }

  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw createError("Quantity must be a positive whole number.");
  }

  if (fromLocationId === toLocationId) {
    throw createError("Source and destination must be different.");
  }

  const [product, fromLocation, toLocation] = await Promise.all([
    Product.findById(productId),
    Outlet.findById(fromLocationId),
    Outlet.findById(toLocationId),
  ]);

  if (!product || product.status !== "active") {
    throw createError("Active product not found.", 404);
  }

  const variant = product.variants.id(variantId);

  if (!variant) {
    throw createError("Product variant not found.", 404);
  }

  // Validate source location.
  if (!fromLocation) {
    throw createError(
      `Source location not found: ${fromLocationId}`,
      404
    );
  }

  if (fromLocation.status !== "active") {
    throw createError("Source location is inactive.", 400);
  }

  // Validate destination location.
  if (!toLocation) {
    throw createError(
      `Destination location not found: ${toLocationId}`,
      404
    );
  }

  if (toLocation.status !== "active") {
    throw createError("Destination location is inactive.", 400);
  }

  const reference = `TRF-${Date.now()}`;

  const transfer = await StockTransfer.create({
    reference,
    productId,
    variantId,
    fromLocationId,
    toLocationId,
    quantity,
    note,
    createdBy: getUserId(user),
  });

  return transfer;
}

// OWNER: Dispatch stock from source inventory.
export async function dispatchTransfer(transferId, user) {
  if (user.role !== "owner") {
    throw createError("Only the owner can dispatch transfers.", 403);
  }

  if (!mongoose.isValidObjectId(transferId)) {
    throw createError("Invalid transfer ID.");
  }

  const session = await mongoose.startSession();
  let result;

  try {
    await session.withTransaction(async () => {
      const transfer = await StockTransfer.findById(transferId).session(
        session
      );

      if (!transfer) {
        throw createError("Transfer not found.", 404);
      }

      if (transfer.status !== "draft") {
        throw createError("Only draft transfers can be dispatched.");
      }

      // Atomically check available stock and deduct it.
      const inventory = await Inventory.findOneAndUpdate(
        {
          productId: transfer.productId,
          variantId: transfer.variantId,
          locationId: transfer.fromLocationId,
          onHand: { $gte: transfer.quantity },
          $expr: {
            $gte: [
              { $subtract: ["$onHand", "$reserved"] },
              transfer.quantity,
            ],
          },
        },
        {
          $inc: { onHand: -transfer.quantity },
        },
        {
          returnDocument: "after",
          session,
        }
      );

      if (!inventory) {
        throw createError(
          "Insufficient available stock at the source location. Please check the product variant and warehouse inventory."
        );
      }

      await StockMovement.create(
        [
          {
            productId: transfer.productId,
            variantId: transfer.variantId,
            locationId: transfer.fromLocationId,
            type: "transfer_dispatch",
            quantity: -transfer.quantity,
            referenceType: "transfer",
            referenceId: transfer._id,
            performedBy: getUserId(user),
            note: `Transfer dispatched: ${transfer.reference}`,
          },
        ],
        { session }
      );

      transfer.status = "in-transit";
      transfer.dispatchedQuantity = transfer.quantity;
      transfer.dispatchedBy = getUserId(user);
      transfer.dispatchedAt = new Date();

      await transfer.save({ session });

      result = transfer;
    });
  } finally {
    await session.endSession();
  }

  return result;
}

// OWNER OR ASSIGNED OUTLET MANAGER: Receive stock.
export async function receiveTransfer(transferId, data, user) {
  if (!mongoose.isValidObjectId(transferId)) {
    throw createError("Invalid transfer ID.");
  }

  const { receivedQuantity, note = "" } = data;

  if (!Number.isInteger(receivedQuantity) || receivedQuantity < 0) {
    throw createError("Received quantity must be a whole number.");
  }

  if (!["owner", "outlet_manager"].includes(user.role)) {
    throw createError("You are not allowed to receive transfers.", 403);
  }

  const session = await mongoose.startSession();
  let result;

  try {
    await session.withTransaction(async () => {
      const transfer = await StockTransfer.findById(transferId).session(
        session
      );

      if (!transfer) {
        throw createError("Transfer not found.", 404);
      }

      if (transfer.status !== "in-transit") {
        throw createError("This transfer is not waiting for receipt.");
      }

      if (
        user.role === "outlet_manager" &&
        getId(transfer.toLocationId) !== getOutletId(user)
      ) {
        throw createError(
          "You can only receive transfers for your assigned outlet.",
          403
        );
      }

      if (receivedQuantity > transfer.dispatchedQuantity) {
        throw createError(
          "Received quantity cannot exceed dispatched quantity."
        );
      }

      const missingQuantity =
        transfer.dispatchedQuantity - receivedQuantity;

      // Add only the physically received quantity.
      if (receivedQuantity > 0) {
        await Inventory.findOneAndUpdate(
          {
            productId: transfer.productId,
            variantId: transfer.variantId,
            locationId: transfer.toLocationId,
          },
          {
            $inc: { onHand: receivedQuantity },
            $setOnInsert: { reserved: 0 },
          },
          {
            returnDocument: "after",
            upsert: true,
            setDefaultsOnInsert: true,
            session,
          }
        );

        await StockMovement.create(
          [
            {
              productId: transfer.productId,
              variantId: transfer.variantId,
              locationId: transfer.toLocationId,
              type: "transfer_receive",
              quantity: receivedQuantity,
              referenceType: "transfer",
              referenceId: transfer._id,
              performedBy: getUserId(user),
              note: `Transfer received: ${transfer.reference}`,
            },
          ],
          { session }
        );
      }

      transfer.receivedQuantity = receivedQuantity;
      transfer.missingQuantity = missingQuantity;
      transfer.receivedBy = getUserId(user);
      transfer.receivedAt = new Date();

      transfer.status =
        missingQuantity > 0 ? "discrepancy" : "received";

      if (note.trim()) {
        transfer.note = [
          transfer.note,
          `Receiving: ${note.trim()}`,
        ]
          .filter(Boolean)
          .join(" | ");
      }

      await transfer.save({ session });

      result = transfer;
    });
  } finally {
    await session.endSession();
  }

  return result;
}

// OWNER sees all. MANAGER sees incoming transfers for their outlet.
export async function getTransfers(user) {
  let filter;

  if (user.role === "owner") {
    filter = {};
  } else if (user.role === "outlet_manager" && getOutletId(user)) {
    filter = { toLocationId: getOutletId(user) };
  } else {
    throw createError("You are not allowed to view transfers.", 403);
  }

  return StockTransfer.find(filter)
    .populate("productId", "name category variants")
    .populate("fromLocationId", "name code")
    .populate("toLocationId", "name code")
    .sort({ createdAt: -1 });
}

// OWNER or assigned MANAGER can view an authorized transfer.
export async function getTransferById(transferId, user) {
  if (!mongoose.isValidObjectId(transferId)) {
    throw createError("Invalid transfer ID.");
  }

  const transfer = await StockTransfer.findById(transferId)
    .populate("productId", "name category variants")
    .populate("fromLocationId", "name code")
    .populate("toLocationId", "name code");

  if (!transfer) {
    throw createError("Transfer not found.", 404);
  }

  if (!["owner", "outlet_manager"].includes(user.role)) {
    throw createError("You are not allowed to view this transfer.", 403);
  }

  if (
    user.role === "outlet_manager" &&
    getId(transfer.toLocationId) !== getOutletId(user)
  ) {
    throw createError("You cannot view this transfer.", 403);
  }

  return transfer;
}
