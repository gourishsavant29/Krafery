import { motion } from 'framer-motion'
import { Apple, ArrowRight, Leaf, Sparkles } from 'lucide-react'
import SEO from '../components/layout/SEO'
import SectionHeading from '../components/ui/SectionHeading'
import OrganicBlob from '../components/ui/OrganicBlob'
import Button from '../components/ui/Button'
import { fadeUp, staggerContainer, viewportOnce } from '../hooks/useScrollAnimation'

const storyBeats = [
  { icon: Apple, title: 'Real fruits' },
  { icon: Leaf, title: 'Botanicals' },
  { icon: Sparkles, title: 'Live cultures' },
]

export default function OurStory() {
  return (
    <>
      <SEO
        title="Our Story"
        description="The Krafery story: great food, better drinking choices, and GRAAB Kombucha made with real fruits, botanicals, and live cultures."
        path="/our-story"
      />

      <section className="relative overflow-hidden pb-20 pt-40 sm:pt-48">
        <OrganicBlob color="#1E5A3A" size={460} className="-left-40 -top-10" opacity={0.15} />
        <OrganicBlob color="#F3C245" size={300} className="-right-24 top-40" opacity={0.25} />
        <div className="container-graab relative">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mx-auto max-w-3xl text-center"
          >
            <span className="eyebrow justify-center">
              <span className="h-1.5 w-1.5 rounded-full bg-coral" /> Our Story
            </span>
            <h1 className="mt-4 font-heading text-display-lg font-black text-balance text-ink">
              Good Vibes.<br />
              <span className="text-coral">Better Sips.</span>
            </h1>
            <p className="mx-auto mt-4 font-heading text-2xl font-bold text-forest-600">
              That&rsquo;s Krafery!
            </p>
            <p className="mx-auto mt-5 max-w-xl text-lg font-semibold leading-relaxed text-ink/75">
              Life is too short for boring drinks and unnecessary sugar!
            </p>
            <Button to="/shop" variant="primary" icon={ArrowRight} className="mt-7">
              Find your flavour
            </Button>
          </motion.div>
        </div>
      </section>

      <section className="section-pad bg-cream-100">
        <div className="container-graab">
          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-blob shadow-lift">
                <img
                  src="/images/brewing/graab-scoby-jars.png"
                  alt="Organic tea and SCOBY cultures used to brew GRAAB kombucha"
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              variants={staggerContainer(0.1)}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="flex flex-col gap-6"
            >
              <span className="eyebrow">Where the idea began</span>
              <h2 className="font-heading text-3xl font-bold text-ink">
                Great food deserves a great sip.
              </h2>
              <p className="text-base leading-relaxed text-ink/70 sm:text-lg">
                Born from a chef’s passion for great food and a personal wellness journey, Krafery
                is all about making better drinking choices without missing out on the fun.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-graab">
          <SectionHeading
            eyebrow="The Krafery recipe"
            title="Wellness should taste exciting!"
            description="That’s why GRAAB Kombucha brings together real fruits, botanicals and live cultures to create refreshing, flavour-packed sips."
            align="center"
          />
          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="mt-12 grid gap-5 md:grid-cols-3"
          >
            {storyBeats.map(({ icon: Icon, title }, index) => (
              <motion.article
                key={title}
                variants={fadeUp}
                className={`flex min-h-48 flex-col items-center justify-center rounded-[2rem] p-7 text-center shadow-soft ${
                  index === 1 ? 'bg-forest-900 text-cream-50' : 'bg-white text-ink'
                }`}
              >
                <span className={`flex h-14 w-14 items-center justify-center rounded-full ${
                  index === 1 ? 'bg-cream-50/15 text-golden-400' : 'bg-golden-100 text-forest-600'
                }`}>
                  <Icon size={25} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-heading text-xl font-bold">{title}</h3>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section-pad bg-forest-900 text-cream-50">
        <div className="container-graab flex flex-col items-center gap-6 text-center">
          <p className="max-w-3xl font-heading text-display-md font-bold text-balance">
            No boring routines. No compromising on taste. Just feel-good sipping, crafted for life.
          </p>
          <h2 className="font-heading text-2xl font-bold">Ready to sip smarter?</h2>
          <Button to="/shop" variant="primary" icon={ArrowRight}>
            Find your flavour. Feel the vibe!
          </Button>
          <p className="text-sm font-semibold text-cream-50/70">Krafery – Crafted for Life.</p>
        </div>
      </section>
    </>
  )
}
