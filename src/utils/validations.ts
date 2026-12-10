import type { Carrier, Product, Shipment } from "../types/models";

export function validateProduct(product: Product): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!product.sku.trim()) {
    errors.push("El SKU no debe estar vacío.");
  }
  if (!(product.weightKg > 0 && product.weightKg <= 100)) {
    errors.push("El peso debe ser mayor que 0 y menor o igual a 100 kg.");
  }
  if (!(product.dimensions.lengthCm > 0 && product.dimensions.lengthCm <= 200)) {
    errors.push("El largo debe ser mayor que 0 y menor o igual a 200 cm.");
  }
  if (!(product.dimensions.widthCm > 0 && product.dimensions.widthCm <= 200)) {
    errors.push("El ancho debe ser mayor que 0 y menor o igual a 200 cm.");
  }
  if (!(product.dimensions.heightCm > 0 && product.dimensions.heightCm <= 200)) {
    errors.push("El alto debe ser mayor que 0 y menor o igual a 200 cm.");
  }
  if (!Number.isFinite(product.stockQuantity) || product.stockQuantity < 0) {
    errors.push("La cantidad de stock debe ser mayor o igual a 0.");
  }
  if (!Number.isFinite(product.minStockThreshold) || product.minStockThreshold < 0) {
    errors.push("El umbral mínimo de stock debe ser mayor o igual a 0.");
  }
  if (!Number.isFinite(product.unitCostUSD) || product.unitCostUSD <= 0) {
    errors.push("El costo unitario debe ser mayor que 0.");
  }

  return { valid: errors.length === 0, errors };
}

export function validateShipment(shipment: Shipment): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!Number.isFinite(shipment.quantity) || shipment.quantity <= 0) {
    errors.push("La cantidad debe ser mayor que 0.");
  }
  if (!Number.isFinite(shipment.declaredValueUSD) || shipment.declaredValueUSD <= 0) {
    errors.push("El valor declarado debe ser mayor que 0.");
  }
  if (!Number.isFinite(shipment.destination.distanceKm) || shipment.destination.distanceKm < 0) {
    errors.push("La distancia debe ser mayor o igual a 0 km.");
  }

  return { valid: errors.length === 0, errors };
}

export function validateCarrier(carrier: Carrier): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!Number.isFinite(carrier.baseRateUSD) || carrier.baseRateUSD < 0) {
    errors.push("La tarifa base debe ser mayor o igual a 0.");
  }
  if (!Number.isFinite(carrier.ratePerKgUSD) || carrier.ratePerKgUSD < 0) {
    errors.push("La tarifa por kg debe ser mayor o igual a 0.");
  }
  if (!Number.isFinite(carrier.ratePerKmUSD) || carrier.ratePerKmUSD < 0) {
    errors.push("La tarifa por km debe ser mayor o igual a 0.");
  }
  if (!Number.isFinite(carrier.avgDeliveryDays) || carrier.avgDeliveryDays <= 0) {
    errors.push("El tiempo promedio de entrega debe ser mayor que 0.");
  }
  if (!Number.isFinite(carrier.onTimeRate) || carrier.onTimeRate < 0 || carrier.onTimeRate > 100) {
    errors.push("La tasa de entrega a tiempo debe estar entre 0 y 100.");
  }
  if (!Number.isFinite(carrier.maxWeightKg) || carrier.maxWeightKg <= 0) {
    errors.push("El peso máximo debe ser mayor que 0.");
  }
  if (carrier.operatesIn.length === 0) {
    errors.push("El transportista debe operar en al menos un país.");
  }

  return { valid: errors.length === 0, errors };
}
