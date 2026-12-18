
export interface Store {
  id: string;
  name: string;
  type: "outlet" | "warehouse";
}

export interface ProductVariant {
  id: string;
  sku: string;
  size: string;
  color: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  storeIds: string[];
  variants: ProductVariant[];
  createdAt: string;
}

export interface CreateProductInput {
  name: string;
  category: string;
  description: string;
  storeIds: string[];
  variants: Omit<ProductVariant, "id">[];
}
