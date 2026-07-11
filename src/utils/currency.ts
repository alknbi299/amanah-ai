/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const NGN_TO_USD_RATE = 0.00065;

export function convertCurrency(amount: number, from: 'NGN' | 'USD', to: 'NGN' | 'USD'): number {
  if (from === to) return amount;
  if (from === 'NGN' && to === 'USD') return amount * NGN_TO_USD_RATE;
  return amount / NGN_TO_USD_RATE;
}

export function formatCurrency(amount: number, currency: 'NGN' | 'USD'): string {
  const symbol = currency === 'NGN' ? '₦' : '$';
  return `${symbol}${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}
