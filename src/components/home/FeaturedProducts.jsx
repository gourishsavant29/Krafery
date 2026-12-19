import { products } from '../../data/products'
import SectionHeading from '../ui/SectionHeading'
import ProductCard from '../ui/ProductCard'
import Button from '../ui/Button'

export default function FeaturedProducts() {
  const featuredProducts = products.filter((product) => product.image)

  return (
    <section className="section-pad">
      <div className="container-graab">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Meet GRAAB"
            title="Real fruit. Real fizz. Really good."
            description="Naturally fermented kombucha, brewed in Bengaluru with real fruit, tea, and live cultures."
          />
          <Button to="/shop" variant="secondary" className="shrink-0">
            Shop All Flavours
          </Button>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
