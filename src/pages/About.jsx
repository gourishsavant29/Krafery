import { motion } from 'framer-motion'
import { MapPin, Users, Factory, Sprout } from 'lucide-react'
import SEO from '../components/layout/SEO'
import SectionHeading from '../components/ui/SectionHeading'
import OrganicBlob from '../components/ui/OrganicBlob'
import { fadeUp, staggerContainer, viewportOnce } from '../hooks/useScrollAnimation'

const stats = [
  { icon: Factory, label: 'Brewed in', value: 'Bengaluru' },
  { icon: Users, label: 'Founded by', value: 'Krafery Beverages' },
  { icon: Sprout, label: 'Ingredients', value: 'Organic & Real' },
  { icon: MapPin, label: 'Delivering across', value: 'Bengaluru City' },
]

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        description="GRAAB Kombucha is handcrafted by Krafery Beverages in Bengaluru — a small team obsessed with real ingredients and honest fermentation."
        path="/about"
      />

      <section className="relative overflow-hidden pb-16 pt-40 sm:pt-48">
        <OrganicBlob color="#F3C245" size={420} className="-right-32 -top-10" opacity={0.3} />
        <div className="container-graab relative">
          <SectionHeading
            eyebrow="About GRAAB"
            title="A small Bengaluru team, obsessed with real fermentation."
            description="GRAAB Kombucha is the flagship craft beverage brand of Krafery Beverages — built by people who care more about what's in the bottle than what's on the label."
          />
        </div>
      </section>

      <section className="section-pad bg-cream-100">
        <div className="container-graab">
          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid grid-cols-2 gap-4 lg:grid-cols-4"
          >
            {stats.map(({ icon: Icon, label, value }) => (
              <motion.div
                key={label}
                variants={fadeUp}
                className="flex flex-col items-center gap-3 rounded-3xl bg-white p-8 text-center shadow-soft"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest-50 text-forest-500">
                  <Icon size={22} />
                </span>
                <p className="text-xs font-semibold uppercase tracking-widest text-ink/40">{label}</p>
                <p className="font-heading text-lg font-semibold text-ink">{value}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

    </>
  )
}
