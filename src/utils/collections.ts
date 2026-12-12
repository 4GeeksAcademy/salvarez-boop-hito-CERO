import type { Carrier, Product, ProductCategory, Shipment, WarehouseLocation } from "../types/models";

export function filterProductsByWarehouse(
  products: Product[],
  warehouse: WarehouseLocation,
): Product[] {
  return products.filter((product) => product.warehouse === warehouse);
}

export function filterProductsByCategory(
  products: Product[],
  category: ProductCategory,
): Product[] {
  return products.filter((product) => product.category === category);
}

export function filterLowStockProducts(products: Product[]): Product[] {
  return products.filter(
    (product) => product.stockQuantity <= product.minStockThreshold,
  );
}

export function sortProductsByStock(
  products: Product[],
  order: "asc" | "desc",
): Product[] {
  return [...products].sort((left, right) =>
    order === "asc"
      ? left.stockQuantity - right.stockQuantity
      : right.stockQuantity - left.stockQuantity,
  );
}

export function sortCarriersByReliability(
  carriers: Carrier[],
  order: "asc" | "desc",
): Carrier[] {
  return [...carriers].sort((left, right) =>
    order === "asc"
      ? left.onTimeRate - right.onTimeRate
      : right.onTimeRate - left.onTimeRate,
  );
}


