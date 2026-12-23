export function getUnitPrice(quantity) {
  if (quantity >= 24) return 210
  if (quantity >= 12) return 230
  if (quantity >= 5) return 279
  if (quantity === 4) return 280
  return 299
}

export function getCartPricing(items) {
  const quantity = items.reduce((total, item) => total + item.quantity, 0)
  const unitPrice = getUnitPrice(quantity)

  return {
    quantity,
    unitPrice,
    total: quantity * unitPrice,
    deliveryUnlocked: quantity >= 2,
    bottlesToDelivery: Math.max(0, 2 - quantity),
  }
}

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}