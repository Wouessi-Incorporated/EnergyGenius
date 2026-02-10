
export const PRICING = {
  HOME: {code: 'HOME', amountZar: 2500, label: 'Home'},
  SME: {code: 'SME', amountZar: 9500, label: 'SME'},
  CLINIC: {code: 'CLINIC', amountZar: 22000, label: 'Clinic / High-load'}
} as const;
export type PricingCode = keyof typeof PRICING;
export function priceByCode(code: PricingCode){ return PRICING[code].amountZar; }
