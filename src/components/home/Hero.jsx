import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowDown, Leaf } from 'lucide-react'
import Button from '../ui/Button'
import OrganicBlob from '../ui/OrganicBlob'
import BubbleField from '../ui/BubbleField'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-cream-50 pb-16 pt-32 sm:pt-40"
    >
      <OrganicBlob color="#F7D2A3" size={520} className="-left-40 -top-20 animate-float-slow" opacity={0.5} />
      <OrganicBlob color="#FF6E63" size={380} className="-right-32 top-40 animate-float" opacity={0.15} />
      <OrganicBlob color="#1E5A3A" size={300} className="bottom-0 left-1/3 animate-float-slow" opacity={0.1} />
      <BubbleField className="right-[8%] top-0 hidden w-40 lg:block" />

      <div className="container-graab relative grid items-center gap-10 lg:min-h-[76vh] lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
        <motion.div style={{ y: textY, opacity }} className="flex max-w-2xl flex-col gap-7">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow w-fit rounded-pill bg-forest-50 px-4 py-2"
          >
            <Leaf size={14} /> Small-batch &middot; Bengaluru
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading text-display-lg font-extrabold uppercase leading-[0.94] tracking-tight text-ink text-balance lg:text-[clamp(2.5rem,5vw,5rem)]"
          >
            Crafted by
            <br />
            <span className="text-coral">Nature.</span>
            <br />
            Brewed with
            <br />
            <span className="text-forest-500">Purpose.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="max-w-md text-lg leading-relaxed text-ink/70"
          >
            Premium handcrafted kombucha brewed in small batches using organic
            ingredients and live cultures.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Button to="/shop" variant="primary">
              Explore Flavours
            </Button>
            <Button to="/our-story" variant="secondary">
              Learn More
            </Button>
          </motion.div>
        </motion.div>

        <motion.figure
          style={{ y: bgY }}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto w-full max-w-2xl"
        >
          <img
            src="/images/hero/graab-bottle-pair.png"
            alt="GRAAB Gongura-Lemongrass and Pineapple-Kaffir Leaves kombucha bottles"
            fetchPriority="high"
            className="aspect-[1.3] w-full rounded-[2rem] object-cover shadow-lift sm:rounded-[2.5rem]"
          />
          <figcaption className="absolute bottom-4 left-4 rounded-full border border-white/60 bg-white/85 px-4 py-2 text-xs font-semibold tracking-wide text-forest-700 shadow-soft backdrop-blur sm:bottom-6 sm:left-6">
            Small-batch brewed in Bengaluru
          </figcaption>
        </motion.figure>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="relative mt-16 flex justify-center text-ink/30"
      >
        <ArrowDown size={22} />
      </motion.div>

    </section>
  )
}