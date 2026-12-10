import type { Carrier, Product, ProductCategory, Shipment, ShipmentStatus } from "../types/models";

export function calculateShippingCost(
  shipment: Shipment,
  product: Product,
  carrier: Carrier,
): number {
  const priorityMultipliers: Record<Shipment["priority"], number> = {
    Standard: 1,
    Express: 1.3,
    "Same-day": 1.6,
  };
  const subtotal =
    carrier.baseRateUSD +
    product.weightKg * carrier.ratePerKgUSD * shipment.quantity +
    shipment.destination.distanceKm * carrier.ratePerKmUSD;

  return Math.round(subtotal * priorityMultipliers[shipment.priority] * 100) / 100;
}

export function scoreCarrierForShipment(
  carrier: Carrier,
  shipment: Shipment,
  product: Product,
): number {
  if (!Number.isFinite(carrier.onTimeRate) || carrier.onTimeRate < 0 || carrier.onTimeRate > 100) {
    throw new RangeError("Carrier on-time rate must be between 0 and 100.");
  }

  let score = carrier.onTimeRate * 0.3;

  if (carrier.operatesIn.includes(shipment.destination.country)) score += 20;
  if (product.weightKg * shipment.quantity <= carrier.maxWeightKg) score += 20;
  if (carrier.acceptsPriority.includes(shipment.priority)) score += 15;
  if (!product.isFragile || carrier.handlesFragile) score += 15;

  return Math.round(score * 100) / 100;
}

export function selectBestCarrier(
  carriers: Carrier[],
  shipment: Shipment,
  product: Product,
): { carrier: Carrier; score: number; cost: number } | null {
  let best: { carrier: Carrier; score: number; cost: number } | null = null;

  for (const carrier of carriers) {
    const score = scoreCarrierForShipment(carrier, shipment, product);
    if (score < 50) continue;

    const cost = calculateShippingCost(shipment, product, carrier);
    if (best === null || cost < best.cost) {
      best = { carrier, score, cost };
    }
  }

  return best;
}

export function countProductsByCategory(
  products: Product[],
): Record<ProductCategory, number> {
  const counts: Record<ProductCategory, number> = {
    Fashion: 0,
    Electronics: 0,
    Cosmetics: 0,
    Home: 0,
    Other: 0,
  };

  for (const product of products) {
    counts[product.category]++;
  }

  return counts;
}

export function calculateTotalInventoryValue(products: Product[]): number {
  const total = products.reduce(
    (sum, product) => sum + product.stockQuantity * product.unitCostUSD,
    0,
  );

  return Math.round(total * 100) / 100;
}

export function calculateAverageShipmentDistance(shipments: Shipment[]): number {
  if (shipments.length === 0) return 0;

  const totalDistance = shipments.reduce(
    (sum, shipment) => sum + shipment.destination.distanceKm,
    0,
  );

  return Math.round((totalDistance / shipments.length) * 100) / 100;
}

export function groupShipmentsByStatus(
  shipments: Shipment[],
): Record<ShipmentStatus, Shipment[]> {
  const groups: Record<ShipmentStatus, Shipment[]> = {
    Pending: [],
    Assigned: [],
    "In transit": [],
    Delivered: [],
    Failed: [],
  };

  for (const shipment of shipments) {
    groups[shipment.status].push(shipment);
  }

  return groups;
}

export function findTopCarriers(
  shipments: Shipment[],
  topN: number,
): Array<{ carrier: string; count: number }> {
  if (!Number.isInteger(topN) || topN < 0) {
    throw new RangeError("topN must be a non-negative integer.");
  }

  const counts = new Map<string, number>();
  for (const shipment of shipments) {
    if (shipment.carrier !== null) {
      counts.set(shipment.carrier, (counts.get(shipment.carrier) ?? 0) + 1);
    }
  }

  return Array.from(counts, ([carrier, count]) => ({ carrier, count }))
    .sort((left, right) => right.count - left.count)
    .slice(0, topN);
}
