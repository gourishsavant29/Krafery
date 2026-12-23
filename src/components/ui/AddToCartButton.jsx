import { Minus, Plus } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { formatINR, getUnitPrice } from '../../utils/pricing'

export default function AddToCartButton({ product }) {
  const { items, itemCount, addItem, updateQuantity, removeItem } = useCart()
  const quantity = items.find((item) => item.product.id === product.id)?.quantity ?? 0
  const displayedCount = itemCount + (quantity === 0 ? 1 : 0)

  const decrementQuantity = () => {
    if (quantity <= 1) {
      removeItem(product.id)
      return
    }

    updateQuantity(product.id, quantity - 1)
  }

  return (
    <div className="flex items-center justify-between gap-3">
      <div
        role="group"
        aria-label={`Quantity of ${product.name}`}
        className="flex h-11 shrink-0 items-center rounded-full border border-ink/10 bg-white p-1"
      >
        <button
          type="button"
          onClick={decrementQuantity}
          disabled={quantity === 0}
          aria-label={`Decrease ${product.name} quantity`}
          className="grid h-9 w-9 place-items-center rounded-full text-ink transition-colors hover:bg-cream-100 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <Minus size={15} aria-hidden="true" />
        </button>
        <span className="min-w-7 text-center text-sm font-semibold tabular-nums" aria-live="polite">
          {quantity}
        </span>
        <button
          type="button"
          onClick={() => addItem(product, 1)}
          aria-label={`Increase ${product.name} quantity`}
          className="grid h-9 w-9 place-items-center rounded-full text-ink transition-colors hover:bg-cream-100"
        >
          <Plus size={15} aria-hidden="true" />
        </button>
      </div>
      <p className="text-right text-xs font-medium text-ink/60">
        {formatINR(getUnitPrice(displayedCount))} / bottle
      </p>
    </div>
  )
}
