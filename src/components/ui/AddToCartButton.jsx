import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, ShoppingCart } from 'lucide-react'
import { MAX_PRODUCT_QUANTITY, useCart } from '../../context/CartContext'

export default function AddToCartButton({ product }) {
  const { items, addItem } = useCart()
  const [selectedQuantity, setSelectedQuantity] = useState(1)
  const [addedQuantity, setAddedQuantity] = useState(0)
  const quantityInCart =
    items.find((item) => item.product.id === product.id)?.quantity ?? 0
  const remaining = MAX_PRODUCT_QUANTITY - quantityInCart
  const quantity = remaining > 0 ? Math.min(selectedQuantity, remaining) : 0

  const handleAdd = () => {
    if (quantity > 0) {
      addItem(product, quantity)
      setAddedQuantity(quantity)
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <label className="flex shrink-0 items-center gap-2 rounded-xl border border-ink/10 bg-white px-3 py-2.5 text-sm font-medium text-ink">
          Qty
          <select
            value={quantity}
            onChange={(event) => setSelectedQuantity(Number(event.target.value))}
            disabled={remaining === 0}
            aria-label={`Quantity of ${product.name}, maximum ${MAX_PRODUCT_QUANTITY}`}
            className="bg-transparent font-semibold outline-none disabled:opacity-60"
          >
            {remaining === 0 ? (
              <option value={0}>Max</option>
            ) : (
              Array.from({ length: remaining }, (_, index) => index + 1).map((count) => (
                <option key={count} value={count}>
                  {count}
                </option>
              ))
            )}
          </select>
        </label>
        <button
          type="button"
          onClick={handleAdd}
          disabled={remaining === 0}
          className="inline-flex min-w-0 flex-1 items-center justify-center gap-2 rounded-pill bg-forest-600 px-3 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-900 disabled:cursor-not-allowed disabled:bg-ink/20"
        >
          <ShoppingCart size={17} className="shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">
            {remaining === 0 ? 'Max in cart' : 'Add to cart'}
          </span>
        </button>
      </div>
      {quantityInCart > 0 && (
        <p className="text-xs text-ink/55">
          In cart: {quantityInCart} of {MAX_PRODUCT_QUANTITY}
        </p>
      )}
      {addedQuantity > 0 && (
        <p role="status" className="flex items-center gap-1 text-xs font-medium text-forest-700">
          <Check size={14} aria-hidden="true" />
          Added {addedQuantity} to your cart.{' '}
          <Link to="/cart" className="underline">View cart</Link>
        </p>
      )}
    </div>
  )
}
