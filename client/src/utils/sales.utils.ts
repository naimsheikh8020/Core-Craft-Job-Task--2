
import type { Sale, SalesReturn } from "../types/sales.types";

export type SalesPeriod = "all" | "7d" | "30d";

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatSalesDate(date: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

export function filterByPeriod<T extends { date: string }>(
  records: T[],
  period: SalesPeriod,
): T[] {
  if (period === "all") return records;

  const days = period === "7d" ? 7 : 30;
  const today = new Date();
  const startDate = new Date(today);

  startDate.setDate(today.getDate() - (days - 1));
  startDate.setHours(0, 0, 0, 0);

  return records.filter((record) => {
    const recordDate = new Date(`${record.date}T00:00:00`);
    return recordDate >= startDate && recordDate <= today;
  });
}

export function getSalesTotals(
  sales: Sale[],
  returns: SalesReturn[],
) {
  const completedSales = sales.filter(
    (sale) => sale.status === "Completed",
  );

  const approvedReturns = returns.filter(
    (item) => item.status === "Approved",
  );

  const grossSales = completedSales.reduce(
    (sum, sale) => sum + sale.subtotal,
    0,
  );

  const discounts = completedSales.reduce(
    (sum, sale) => sum + sale.discount,
    0,
  );

  const returnValue = approvedReturns.reduce(
    (sum, item) => sum + item.returnValue,
    0,
  );

  const refunds = approvedReturns.reduce(
    (sum, item) => sum + item.refundAmount,
    0,
  );

  const netSales = grossSales - discounts - returnValue;

  const totalCollected = completedSales.reduce(
    (sum, sale) => sum + sale.paidAmount,
    0,
  );

  const outstanding = completedSales.reduce(
    (sum, sale) => sum + sale.dueAmount,
    0,
  );

  return {
    grossSales,
    discounts,
    returnValue,
    refunds,
    netSales,
    totalCollected,
    outstanding,
    totalOrders: completedSales.length,
    totalReturnedItems: approvedReturns.reduce(
      (sum, item) => sum + item.quantity,
      0,
    ),
  };
}
