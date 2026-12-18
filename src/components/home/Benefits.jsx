import { motion, useReducedMotion } from 'framer-motion'
import { Hand, Heart, Sparkles, Leaf, Zap, ShieldCheck, Ban, CircleOff } from 'lucide-react'
import { fadeUp, staggerContainer, viewportOnce } from '../../hooks/useScrollAnimation'

export const benefits = [
  { icon: Hand, title: 'Handcrafted', desc: 'Brewed in small batches, bottle by bottle.' },
  { icon: Heart, title: 'Gut Friendly', desc: 'Supports a balanced, happy gut microbiome.' },
  { icon: Sparkles, title: 'Live Probiotics', desc: 'Alive with cultures from real fermentation.' },
  { icon: Leaf, title: 'Organic Ingredients', desc: 'Real tea, fruit, and botanicals — nothing else.' },
  { icon: Zap, title: 'Naturally Energizing', desc: 'A gentle lift, without the crash.' },
  { icon: ShieldCheck, title: 'Rich in Antioxidants', desc: 'Botanicals that do more than just taste good.' },
  { icon: Ban, title: 'Zero Artificial Flavours', desc: 'Flavour comes from real fruit, always.' },
  { icon: CircleOff, title: 'No Added CO\u2082', desc: 'Fizz is 100% naturally fermented.' },
]

const hoverPalettes = [
  {
    surface: 'hover:bg-coral-700',
    text: 'group-hover:text-white',
    icon: 'group-hover:bg-white group-hover:text-coral-700',
  },
  {
    surface: 'hover:bg-forest-900',
    text: 'group-hover:text-white',
    icon: 'group-hover:bg-golden-400 group-hover:text-forest-900',
  },
  {
    surface: 'hover:bg-blue-700',
    text: 'group-hover:text-white',
    icon: 'group-hover:bg-white group-hover:text-blue-700',
  },
  {
    surface: 'hover:bg-golden-400',
    text: 'group-hover:text-ink',
    icon: 'group-hover:bg-ink group-hover:text-golden-400',
  },
]

export default function Benefits() {
  const reducedMotion = useReducedMotion()

  return (
    <section className="section-pad relative bg-cream-100">
      <div className="container-graab">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-body text-xs font-bold uppercase tracking-[0.18em] text-forest-600 shadow-soft">
            <span className="h-2 w-2 rounded-full bg-coral" />
            Why GRAAB
          </span>
          <h2 className="mt-5 font-display text-display-md font-bold tracking-tight text-ink text-balance">
            Good for your gut. <span className="text-coral-700">Good, period.</span>
          </h2>
          <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-ink/70 sm:text-lg">
            Every bottle is brewed to deliver real benefits — not just a nice label.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
        >
          {benefits.map(({ icon: Icon, title, desc }, index) => {
            const palette = hoverPalettes[index % hoverPalettes.length]

            return (
              <motion.div
                key={title}
                variants={fadeUp}
                whileHover={reducedMotion ? undefined : { y: -6 }}
                className={`group flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-soft transition-all duration-300 hover:shadow-lift ${palette.surface}`}
              >
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-50 text-forest-500 transition-colors ${palette.icon}`}>
                  <Icon size={22} />
                </span>
                <div>
                  <h3 className={`font-display text-lg font-bold tracking-tight text-ink transition-colors ${palette.text}`}>{title}</h3>
                  <p className={`mt-2 font-body text-sm leading-relaxed tracking-[0.01em] text-ink/70 transition-colors ${palette.text}`}>{desc}</p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
