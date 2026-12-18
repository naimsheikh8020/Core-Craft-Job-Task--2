
export type PaymentMethod = "Cash" | "Card" | "bKash" | "Nagad";

export type PaymentStatus = "Paid" | "Partially Paid" | "Unpaid";

export type SaleStatus = "Completed" | "Cancelled";

export type ReturnStatus = "Pending" | "Approved" | "Rejected";

export interface Outlet {
  id: string;
  name: string;
}

export interface SalePayment {
  method: PaymentMethod;
  amount: number;
}

export interface Sale {
  id: string;
  orderNumber: string;
  outletId: string;
  outletName: string;
  customerName: string;
  items: string[];
  subtotal: number;
  discount: number;
  total: number;
  payments: SalePayment[];
  paidAmount: number;
  dueAmount: number;
  paymentStatus: PaymentStatus;
  status: SaleStatus;
  date: string;
}

export interface SalesReturn {
  id: string;
  returnNumber: string;
  orderNumber: string;
  outletId: string;
  outletName: string;
  customerName: string;
  productName: string;
  quantity: number;
  returnValue: number;
  refundAmount: number;
  status: ReturnStatus;
  date: string;
}
