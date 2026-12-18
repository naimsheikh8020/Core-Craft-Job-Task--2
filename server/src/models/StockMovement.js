
import mongoose from "mongoose";

const stockMovementSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    variantId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    locationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Outlet",
      required: true,
    },
    type: {
      type: String,
      enum: [
        "sale",
        "return",
        "transfer_dispatch",
        "transfer_receive",
        "adjustment",
      ],
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      validate: {
        validator: Number.isInteger,
        message: "Quantity must be an integer",
      },
    },
    referenceType: {
      type: String,
      enum: ["sale", "return", "transfer", "adjustment"],
      required: true,
    },
    referenceId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null,
    },
    performedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    note: {
      type: String,
      default: "",
      trim: true,
    },
  },
  { timestamps: true },
);

stockMovementSchema.index({ locationId: 1, createdAt: -1 });
stockMovementSchema.index({ productId: 1, variantId: 1, createdAt: -1 });

export const StockMovement = mongoose.model(
  "StockMovement",
  stockMovementSchema,
);
