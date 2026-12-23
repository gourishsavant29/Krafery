import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import AddToCartButton from '../components/ui/AddToCartButton'
import SEO from '../components/layout/SEO'
import SubscriptionPlans from '../components/shop/SubscriptionPlans'
import { products } from '../data/products'
import { formatINR } from '../utils/pricing'

const priceTiers = [
  { quantity: '2–3 bottles', price: 299 },
  { quantity: 'Pack of 4', price: 280, total: 1120 },
  { quantity: 'All 5 flavours', price: 279, total: 1395 },
  { quantity: '6–11 bottles', price: 279 },
  { quantity: '12–23 bottles', price: 230 },
  { quantity: '24+ bottles', price: 210 },
]

const flavourFilters = [
  { label: 'All flavours', value: 'all' },
  ...Array.from(
    new Set(products.flatMap((product) => product.tags ?? [])),
  ).map((tag) => ({ label: tag, value: tag })),
]

function BottleIllustration({ product }) {
  return (
    <svg
      viewBox="0 0 240 300"
      role="img"
      aria-label={`Illustrated ${product.name} kombucha bottle`}
      className="h-full w-full"
    >
      <ellipse cx="120" cy="266" rx="57" ry="12" fill="#2A1B12" opacity=".12" />
      <path
        d="M101 35h38v38c0 12 4 20 15 31 12 12 18 26 18 45v88c0 14-10 24-24 24H92c-14 0-24-10-24-24v-88c0-19 6-33 18-45 11-11 15-19 15-31V35Z"
        fill="#FFFDF3"
        stroke="#2A1B12"
        strokeWidth="5"
      />
      <path d="M101 35h38v22h-38z" fill="#1E5A3A" />
      <path d="M78 146h84v69H78z" fill={product.color} />
      <path d="M87 153h66v55H87z" fill="#FFFDF3" opacity=".9" />
      <text
        x="120"
        y="176"
        textAnchor="middle"
        fill="#1E5A3A"
        fontFamily="sans-serif"
        fontSize="17"
        fontWeight="900"
        letterSpacing="1"
      >
        GRAAB
      </text>
      <text
        x="120"
        y="193"
        textAnchor="middle"
        fill="#2A1B12"
        fontFamily="sans-serif"
        fontSize="8"
        fontWeight="700"
      >
        {product.name.toUpperCase()}
      </text>
      <path d="M91 96c13-12 30-12 43 0" fill="none" stroke={product.color} strokeWidth="5" strokeLinecap="round" />
      <circle cx="87" cy="115" r="5" fill={product.color} opacity=".8" />
      <circle cx="153" cy="111" r="8" fill={product.color} opacity=".5" />
    </svg>
  )
}

function ShopProductCard({ product, index, reduceMotion }) {
  const badge = product.tags?.includes('New') ? 'New' : product.tags?.[0]

  return (
    <motion.article
      layout={!reduceMotion}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, y: 12 }}
      transition={{ duration: reduceMotion ? 0 : 0.35, delay: reduceMotion ? 0 : index * 0.05 }}
      whileHover={reduceMotion ? undefined : { y: -5 }}
      className="group flex h-full flex-col rounded-[1.75rem] border border-ink/10 bg-white p-3 shadow-soft transition-shadow duration-300 hover:shadow-lift sm:p-4"
    >
      <Link
        to={`/shop/${product.slug}`}
        className="relative mb-4 grid aspect-[4/3] overflow-hidden rounded-[1.25rem] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-700"
        style={{ backgroundColor: `${product.color}24` }}
        aria-label={`Explore ${product.name} kombucha`}
      >
        {product.image ? (
          <img
            src={product.image}
            alt={product.imageAlt || `${product.name} product`}
            loading="lazy"
            style={{ objectPosition: product.imagePosition || 'center' }}
            className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.04] ${
              product.imagePosition ? 'object-cover' : 'object-contain'
            }`}
          />
        ) : (
          <div className="mx-auto h-full w-[68%] py-2 transition-transform duration-500 group-hover:scale-[1.04]">
            <BottleIllustration product={product} />
          </div>
        )}
        {badge && (
          <span
            className="absolute left-3 top-3 rounded-full border border-white/80 bg-white/90 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-ink shadow-sm"
          >
            {badge}
          </span>
        )}
        <span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-white text-ink shadow-sm transition-transform duration-300 group-hover:rotate-45">
          <ArrowUpRight size={17} aria-hidden="true" />
        </span>
      </Link>

      <div className="flex flex-1 flex-col px-1 pb-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-forest-700">
              {product.tagline}
            </p>
            <h3 className="mt-1 font-heading text-xl font-bold leading-tight text-ink">
              {product.name}
            </h3>
          </div>
          <span className="shrink-0 rounded-full bg-cream-100 px-2.5 py-1 text-xs font-bold text-ink/70">
            {product.size}
          </span>
        </div>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">
          {product.shortDescription}
        </p>
        <div className="mt-5 grid gap-2">
          <AddToCartButton product={product} />
          <Link
            to={`/shop/${product.slug}`}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-ink/15 px-4 text-sm font-bold text-ink transition-colors hover:border-ink hover:bg-cream-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-700"
          >
            Get the flavour notes
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </motion.article>
  )
}

export default function Shop() {
  const [activeFilter, setActiveFilter] = useState('all')
  const reduceMotion = useReducedMotion()
  const filteredProducts =
    activeFilter === 'all'
      ? products
      : products.filter((product) => product.tags?.includes(activeFilter))

  return (
    <>
      <SEO
        title="Shop"
        description="Shop GRAAB's small-batch kombucha lineup — Pineapple & Kaffir Leaves and Hibiscus & Pomegranate. Naturally fermented, organic, live-culture kombucha delivered across Bengaluru."
        path="/shop"
      />

      <section className="relative isolate overflow-hidden bg-cream-50 pb-14 pt-32 sm:pb-20 sm:pt-40">
        <div className="pointer-events-none absolute -right-36 top-12 -z-10 h-80 w-80 rounded-full bg-[#FFC83D]/35 blur-3xl sm:h-[30rem] sm:w-[30rem]" />
        <div className="container-graab grid items-center gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.55 }}
            className="relative z-10"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-forest-700/15 bg-white/75 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-forest-700">
              <Sparkles size={14} aria-hidden="true" />
              The GRAAB flavour drop
            </span>
            <h1 className="mt-6 max-w-2xl font-heading text-[clamp(3rem,7vw,6rem)] font-black leading-[0.9] tracking-[-0.06em] text-ink">
              Pick your
              <span className="block text-coral-700">sip personality.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-ink/75 sm:text-lg">
              Five small-batch flavours. Big flavour energy. Naturally fermented and brewed in Bengaluru.
            </p>
            <a href="#lineup" className="btn-primary mt-7 inline-flex min-h-12">
              Meet the lineup
              <ArrowDown size={17} aria-hidden="true" />
            </a>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink/55">
              Real fruit · Live cultures · No boring sips
            </p>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : 0.1 }}
            className="relative mx-auto w-full max-w-2xl"
          >
            <div className="absolute -left-2 top-5 z-10 grid h-20 w-20 -rotate-12 place-items-center rounded-full border-[5px] border-white bg-[#FFC83D] text-center text-[10px] font-black uppercase leading-tight tracking-wide text-ink shadow-lg sm:-left-4 sm:h-24 sm:w-24">
              Bengaluru
              <br />
              brewed
            </div>
            <div className="overflow-hidden rounded-[2rem] border-[6px] border-white bg-[#F7E9D1] shadow-lift sm:rounded-[2.5rem]">
              <img
                src="/images/hero/graab-flavour-lineup.png"
                alt="A lineup of GRAAB kombucha bottles in different flavours"
                fetchPriority="high"
                className="aspect-[1.18/1] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 right-3 rotate-6 rounded-full border-[4px] border-white bg-coral-700 px-4 py-2 text-xs font-black uppercase tracking-wide text-white shadow-lg sm:right-8">
              Find your flavour
            </div>
          </motion.div>
        </div>
      </section>

      <section id="lineup" className="scroll-mt-24 bg-[#FFFDF3] py-16 sm:py-24">
        <div className="container-graab">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-coral-700">
                Five ways to refresh
              </p>
              <h2 className="mt-3 font-heading text-4xl font-black tracking-[-0.04em] text-ink sm:text-5xl">
                The flavour lineup
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-ink/65">
                Tap a mood. Meet a flavour. Every bottle is brewed in small batches with live cultures.
              </p>
            </div>
            <p className="text-sm font-bold text-ink/55" aria-live="polite">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'flavour' : 'flavours'}
            </p>
          </div>

          <div
            className="-mx-1 mt-7 flex gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="group"
            aria-label="Filter flavours"
          >
            {flavourFilters.map((filter) => {
              const isActive = activeFilter === filter.value
              return (
                <button
                  key={filter.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter.value)}
                  className={`min-h-11 shrink-0 rounded-full border px-5 text-sm font-bold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-700 ${
                    isActive
                      ? 'border-ink bg-ink text-white shadow-md'
                      : 'border-ink/15 bg-white text-ink hover:border-coral-700 hover:bg-[#FFE7DF]'
                  }`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>

          <div className="mt-6 rounded-2xl border border-forest-700/15 bg-white p-5 sm:p-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-coral-700">
                  Better together
                </p>
                <h3 className="mt-1 font-heading text-xl font-bold text-ink">Bottle pricing</h3>
              </div>
              <p className="text-sm font-medium text-ink/60">Minimum order: 2 bottles</p>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
              {priceTiers.map((tier) => (
                <div key={tier.quantity} className="rounded-xl bg-cream-50 p-3">
                  <p className="text-xs font-semibold text-ink/60">{tier.quantity}</p>
                  <p className="mt-1 font-heading text-lg font-bold text-forest-800">
                    {formatINR(tier.price)} <span className="font-sans text-xs font-medium">/ bottle</span>
                  </p>
                  {tier.total && (
                    <p className="mt-0.5 text-xs text-ink/55">{formatINR(tier.total)} total</p>
                  )}
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-ink/55">
              Prices update automatically with your total bottle count. Delivery unlocks at 2 bottles.
            </p>
          </div>

          <motion.div layout={!reduceMotion} className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, index) => (
                <ShopProductCard
                  key={product.id}
                  product={product}
                  index={index}
                  reduceMotion={reduceMotion}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <SubscriptionPlans />
    </>
  )
}
