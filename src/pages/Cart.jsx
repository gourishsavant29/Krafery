import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import SEO from '../components/layout/SEO'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatINR, getCartPricing } from '../utils/pricing'

export default function Cart() {
  const { items, itemCount, updateQuantity, removeItem } = useCart()
  const pricing = getCartPricing(items)

  return (
    <>
      <SEO
        title="Your Cart"
        description="Review your GRAAB kombucha selections before placing your order."
        path="/cart"
      />

      <section className="relative overflow-hidden pb-28 pt-40 sm:pt-48">
        <div className="container-graab">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                Your order
              </p>
              <h1 className="mt-3 font-heading text-display-md font-bold text-ink">Shopping cart</h1>
              <p className="mt-3 text-ink/60">
                {itemCount} {itemCount === 1 ? 'bottle' : 'bottles'} selected
              </p>
            </div>
            <Link
              to="/shop"
              className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-forest-600 transition-colors hover:text-forest-900"
            >
              <ArrowLeft size={17} />
              Continue shopping
            </Link>
          </div>

          {items.length === 0 ? (
            <div className="mt-10 flex flex-col items-center rounded-[2rem] bg-white px-6 py-16 text-center shadow-soft">
              <ShoppingBag size={36} className="text-forest-500" aria-hidden="true" />
              <h2 className="mt-4 font-heading text-xl font-bold text-ink">Your cart is empty</h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-ink/60">
                Explore the lineup and add your favourite flavours to get started.
              </p>
              <Link to="/shop" className="btn-primary mt-6">
                Explore flavours
              </Link>
            </div>
          ) : (
            <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
              <ul className="flex flex-col gap-4">
                {items.map(({ product, quantity }) => (
                  <li
                    key={product.id}
                    className="flex flex-col gap-5 rounded-[2rem] bg-white p-5 shadow-soft sm:flex-row sm:items-center sm:justify-between sm:p-6"
                  >
                    <div>
                      <h2 className="font-heading text-lg font-semibold text-ink">{product.name}</h2>
                      <p className="mt-1 text-sm text-ink/60">{product.tagline}</p>
                      <p className="mt-2 text-xs font-medium text-forest-600">{product.size}</p>
                    </div>

                    <div className="flex items-center justify-between gap-5 sm:justify-end">
                      <div className="flex items-center gap-2 rounded-pill border border-ink/10 p-1">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          disabled={quantity <= 1}
                          aria-label={`Decrease ${product.name} quantity`}
                          className="flex h-9 w-9 items-center justify-center rounded-full text-ink transition-colors hover:bg-forest-50 disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="min-w-6 text-center text-sm font-semibold" aria-live="polite">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          aria-label={`Increase ${product.name} quantity`}
                          className="flex h-9 w-9 items-center justify-center rounded-full text-ink transition-colors hover:bg-forest-50"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        aria-label={`Remove ${product.name} from cart`}
                        className="flex h-10 w-10 items-center justify-center rounded-full text-ink/50 transition-colors hover:bg-coral-50 hover:text-coral-700"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <aside className="rounded-[2rem] bg-forest-900 p-6 text-cream-50 shadow-soft sm:p-8 lg:sticky lg:top-28">
                <h2 className="font-heading text-xl font-bold">Order summary</h2>
                <div className="mt-5 flex justify-between border-b border-white/15 pb-4 text-sm">
                  <span className="text-cream-100/70">Items</span>
                  <span className="font-semibold">{itemCount} bottles</span>
                </div>
                <div className="mt-4 flex justify-between text-sm">
                  <span className="text-cream-100/70">Price per bottle</span>
                  <span className="font-semibold">{formatINR(pricing.unitPrice)}</span>
                </div>
                <div className="mt-3 flex justify-between border-b border-white/15 pb-4 text-sm">
                  <span className="text-cream-100/70">Subtotal</span>
                  <span className="font-semibold">{formatINR(pricing.total)}</span>
                </div>
                <p
                  role="status"
                  className={`mt-4 rounded-xl px-4 py-3 text-sm leading-relaxed ${
                    pricing.deliveryUnlocked
                      ? 'bg-white/10 text-cream-50'
                      : 'bg-[#FFC83D] text-ink'
                  }`}
                >
                  {pricing.deliveryUnlocked
                    ? 'Delivery unlocked for your order.'
                    : `Add ${pricing.bottlesToDelivery} more bottle to your order and unlock delivery!`}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-cream-100/75">
                  Minimum order: 2 bottles. Online checkout is not available yet; your cart is saved while you browse.
                </p>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
