import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { fadeUp, viewportOnce } from '../../hooks/useScrollAnimation'
import AddToCartButton from './AddToCartButton'

export default function ProductCard({ product, index = 0 }) {
  return (
    <motion.article
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      transition={{ delay: index * 0.1 }}
      className="group flex flex-col rounded-[2rem] border-t-4 bg-white p-6 shadow-soft transition-shadow duration-500 hover:shadow-lift"
      style={{ borderTopColor: product.color }}
    >
      {product.image && (
        <Link
          to={`/shop/${product.slug}`}
          className="mb-5 block overflow-hidden rounded-2xl bg-cream-100"
        >
          <img
            src={product.image}
            alt={product.imageAlt || `${product.name} product`}
            loading="lazy"
            style={{ objectPosition: product.imagePosition || 'center' }}
            className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </Link>
      )}
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/shop/${product.slug}`} className="group/title">
            <h3 className="font-heading text-lg font-semibold text-ink">{product.name}</h3>
            <p className="text-sm text-ink/60 transition-colors group-hover/title:text-forest-600">
              {product.tagline}
            </p>
          </Link>
          <span className="whitespace-nowrap rounded-pill bg-forest-50 px-2.5 py-1 text-xs font-semibold text-forest-500">
            {product.size}
          </span>
        </div>
        {product.tags?.[0] && (
          <span className="w-fit rounded-pill bg-forest-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-forest-600">
            {product.tags[0]}
          </span>
        )}
        <p className="text-sm leading-relaxed text-ink/70">{product.shortDescription}</p>

        <div className="mt-auto flex flex-col gap-3 pt-3">
          <AddToCartButton product={product} />
          <Link
            to={`/shop/${product.slug}`}
            className="inline-flex items-center justify-end gap-1 text-sm font-semibold text-coral-700 transition-colors hover:text-coral-800"
          >
            View Details
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </motion.article>
  )
}
