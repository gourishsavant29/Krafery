import { motion } from 'framer-motion'
import SEO from '../components/layout/SEO'
import OrganicBlob from '../components/ui/OrganicBlob'
import Benefits from '../components/home/Benefits'
import { fadeUp } from '../hooks/useScrollAnimation'

export default function BenefitsPage() {
  return (
    <>
      <SEO
        title="Benefits"
        description="Why GRAAB kombucha is good for your gut — live probiotics, organic ingredients, antioxidants, and zero artificial flavours."
        path="/benefits"
      />

      <section className="relative overflow-hidden pb-8 pt-40 sm:pt-48">
        <OrganicBlob color="#1D3FD3" size={380} className="-right-32 -top-10" opacity={0.1} />
        <div className="container-graab relative">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="max-w-4xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-body text-xs font-bold uppercase tracking-[0.18em] text-coral-700 shadow-soft">
              <span className="h-2 w-2 rounded-full bg-coral" />
              Benefits at a glance
            </span>
            <h1 className="mt-6 font-display text-display-xl font-bold tracking-tight text-ink text-balance">
              What every bottle brings <span className="text-forest-500">to the table.</span>
            </h1>
            <p className="mt-5 max-w-2xl font-body text-lg leading-relaxed text-ink/70">
              Kombucha isn&rsquo;t a trend for us — it&rsquo;s a functional, fermented drink with real, tastable benefits.
            </p>
          </motion.div>
        </div>
      </section>

      <Benefits />
    </>
  )
}
