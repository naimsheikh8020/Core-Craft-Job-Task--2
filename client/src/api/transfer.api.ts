
import { api } from "./axios";

import type {
  CreateTransferInput,
  ReceiveTransferInput,
  StockTransfer,
} from "../types/transfer.types";

interface MongoLocation {
  _id: string;
  name: string;
}

interface MongoVariant {
  _id: string;
  sku: string;
  size: string;
  color: string;
}

interface MongoProduct {
  _id: string;
  name: string;
  variants: MongoVariant[];
}

interface TransferResponse {
  _id: string;
  reference: string;
  productId: MongoProduct;
  variantId: string;
  fromLocationId: MongoLocation;
  toLocationId: MongoLocation;
  quantity: number;
  dispatchedQuantity: number;
  receivedQuantity: number;
  missingQuantity: number;
  status: StockTransfer["status"];
  note: string;
  createdAt: string;
  dispatchedAt?: string;
  receivedAt?: string;
}

interface TransfersResponse {
  transfers: TransferResponse[];
}

interface SingleTransferResponse {
  transfer: TransferResponse;
}

interface MutationResponse {
  transfer: {
    _id: string;
  };
}

function mapTransfer(item: TransferResponse): StockTransfer {
  const variant = item.productId.variants.find(
    (entry) => entry._id === item.variantId
  );

  return {
    id: item._id,
    reference: item.reference,

    product: {
      id: item.variantId,
      productId: item.productId._id,
      variantId: item.variantId,
      name: item.productId.name,
      sku: variant?.sku ?? "",
      size: variant?.size ?? "",
      color: variant?.color ?? "",
    },

    fromLocationId: item.fromLocationId._id,
    fromLocation: item.fromLocationId.name,

    toLocationId: item.toLocationId._id,
    toLocation: item.toLocationId.name,

    quantity: item.dispatchedQuantity || item.quantity,
    receivedQuantity: item.receivedQuantity,
    missingQuantity: item.missingQuantity,
    status: item.status,
    note: item.note ?? "",
    createdAt: item.createdAt,
    dispatchedAt: item.dispatchedAt,
    receivedAt: item.receivedAt,
  };
}

async function getTransferById(id: string): Promise<StockTransfer> {
  const { data } = await api.get<SingleTransferResponse>(
    `/transfers/${id}`
  );

  return mapTransfer(data.transfer);
}

export const transferApi = {
  async getAll(): Promise<StockTransfer[]> {
    const { data } = await api.get<TransfersResponse>("/transfers");

    return data.transfers.map(mapTransfer);
  },

  async create(input: CreateTransferInput): Promise<StockTransfer> {
    const { data } = await api.post<MutationResponse>(
      "/transfers",
      input
    );

    return getTransferById(data.transfer._id);
  },

  async dispatch(id: string): Promise<StockTransfer> {
    await api.patch(`/transfers/${id}/dispatch`);

    return getTransferById(id);
  },

  async receive(
    id: string,
    input: ReceiveTransferInput
  ): Promise<StockTransfer> {
    await api.patch(`/transfers/${id}/receive`, input);

    return getTransferById(id);
  },
};
