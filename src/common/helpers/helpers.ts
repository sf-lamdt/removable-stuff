/**
 * Format currency amount with ¥ prefix and thousand separators
 * @param amount - The amount to format (number)
 * @returns Formatted string: ¥1,230,000
 * @example
 * formatCurrency(1230000) // Returns "¥1,230,000"
 * formatCurrency(0) // Returns "¥0"
 * formatCurrency(null) // Returns "¥0"
 */
export const formatCurrency = (amount: number | null | undefined): string => {
  if (amount === null || amount === undefined || isNaN(amount)) {
    return '¥0'
  }

  // Round to integer (no decimals)
  const roundedAmount = Math.round(amount)

  // Format with thousand separators (comma)
  // Use 'ja-JP' locale which uses comma as thousand separator
  const formatted = roundedAmount.toLocaleString('ja-JP', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  })

  return `¥${formatted}`
}
