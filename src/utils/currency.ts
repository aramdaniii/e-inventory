/**
 * Format currency as Indonesian Rupiah (IDR)
 * @param amount - The amount to format
 * @param options - Formatting options
 * @returns Formatted currency string
 */
export const formatIDR = (amount: number, options?: {
  minimumFractionDigits?: number
  maximumFractionDigits?: number
}): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: options?.minimumFractionDigits ?? 0,
    maximumFractionDigits: options?.maximumFractionDigits ?? 0,
  }).format(amount)
}

/**
 * Parse input string to number for Rupiah input
 * @param value - Input string value
 * @returns Parsed number or 0
 */
export const parseRupiahInput = (value: string): number => {
  // Remove all non-digit characters
  const cleanValue = value.replace(/[^\d]/g, '')
  const parsed = parseInt(cleanValue, 10)
  return isNaN(parsed) ? 0 : parsed
}

/**
 * Format number for input field (no currency symbol, just formatted number)
 * @param amount - The amount to format
 * @returns Formatted number string
 */
export const formatRupiahInput = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}
