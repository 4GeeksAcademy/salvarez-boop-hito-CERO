import type { ValidationIssue, ValidationResult } from "../types/models";

function createResult(errors: ValidationIssue[]): ValidationResult {
  return { valid: errors.length === 0, errors };
}

export function validateRequired(value: unknown, field: string): ValidationResult {
  const isMissing =
    value === null ||
    value === undefined ||
    (typeof value === "string" && value.trim().length === 0);

  return createResult(isMissing ? [{ field, message: `${field} is required.` }] : []);
}

export function validatePositiveNumber(value: unknown, field: string): ValidationResult {
  const isPositiveNumber = typeof value === "number" && Number.isFinite(value) && value > 0;

  return createResult(
    isPositiveNumber ? [] : [{ field, message: `${field} must be a positive number.` }],
  );
}
