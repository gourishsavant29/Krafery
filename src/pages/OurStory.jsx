import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, Leaf, Sparkles } from 'lucide-react'
import SEO from '../components/layout/SEO'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import { fadeUp, staggerContainer, viewportOnce } from '../hooks/useScrollAnimation'

const pillars = [
  {
    title: 'Small batches',
    desc: 'We brew in volumes we can actually taste-test and stand behind — never scaled past what we can vouch for.',
  },
  {
    title: 'Naturally fizzy',
    desc: 'Every bubble comes from live fermentation. No added CO\u2082, no shortcuts to carbonation.',
  },
  {
    title: 'Real ingredients',
    desc: 'Organic tea, real fruit, real botanicals. If it isn\u2019t something you\u2019d recognise, it isn\u2019t in the bottle.',
  },
  {
    title: 'Real people',
    desc: 'A small, hands-on team in Bengaluru — sourcing, brewing, bottling, and tasting every batch ourselves.',
  },
  {
    title: 'Real impact',
    desc: 'Better gut health, honest labels, and a supply chain we can trace back to the source.',
  },
]

const pillarCardMotion = {
  hidden: { opacity: 0, y: 36, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 85, damping: 16 },
  },
}

export default function OurStory() {
  return (
    <>
      <SEO
        title="Our Story"
        description="At GRAAB Kombucha we believe good health starts with what's real. Discover the story behind Krafery Beverages and our small-batch kombucha."
        path="/our-story"
      />

      <section className="relative isolate overflow-hidden bg-forest-900 pb-20 pt-36 text-cream-50 sm:pb-28 sm:pt-44">
        <div className="pointer-events-none absolute -right-36 -top-32 h-[28rem] w-[28rem] rounded-full bg-golden-400/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-48 left-1/4 h-96 w-96 rounded-full bg-coral/10 blur-3xl" />
        <div className="container-graab relative grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 rounded-pill border border-cream-50/20 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-golden-400">
              <span className="h-1.5 w-1.5 rounded-full bg-coral" />
              Our Story · Krafery
            </span>
            <h1 className="mt-7 font-heading text-display-xl font-bold text-balance">
              Good health starts with <span className="text-golden-400">what&rsquo;s real.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-cream-100/80 sm:text-xl">
              Every bottle of GRAAB is handcrafted with organic tea, SCOBY, and carefully
              selected botanicals. We brew in small batches, because trust is built one bottle
              at a time.
            </p>
            <a
              href="#founder"
              className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-pill bg-cream-50 px-6 text-sm font-bold text-forest-900 transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-golden-400"
            >
              The story behind the brew
              <ArrowDown size={17} aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.12 }}
            className="relative mx-auto w-full max-w-xl"
          >
            <div className="absolute -inset-3 rotate-3 rounded-[2rem] border border-golden-400/30 sm:-inset-4" />
            <div className="relative rounded-[1.75rem] bg-cream-50 p-7 text-ink shadow-lift sm:p-10">
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-forest-600">
                  <Sparkles size={15} aria-hidden="true" />
                  The idea
                </span>
                <span className="font-display text-xs font-bold uppercase tracking-[0.16em] text-ink/40">
                  01 / 01
                </span>
              </div>
              <p className="mt-10 font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                A better choice when you reach for a drink.
              </p>
              <div className="mt-9 flex items-center gap-3 border-t border-ink/10 pt-5">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-golden-100 text-forest-700">
                  <Leaf size={19} aria-hidden="true" />
                </span>
                <span className="text-sm font-bold text-forest-700">Krafery — Crafted for Life</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="founder" className="scroll-mt-24 bg-cream-100 py-20 sm:py-28 lg:py-32">
        <div className="container-graab grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="relative mx-auto w-full max-w-xl"
          >
            <div className="absolute -bottom-4 -left-4 -right-4 top-4 rounded-[2.5rem] bg-golden-400/70 sm:-bottom-5 sm:-left-5 sm:-right-5 sm:top-5" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border-[6px] border-white bg-white shadow-lift">
              <img
                src="/images/team/graab-founder.jpeg"
                alt="Founder of Krafery, the team behind GRAAB kombucha"
                className="h-full w-full object-cover object-[center_30%]"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-white/20 bg-forest-900/90 p-4 text-cream-50 backdrop-blur-sm sm:bottom-5 sm:left-5 sm:right-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-golden-400">
                    The beginning
                  </p>
                  <p className="mt-1 text-sm font-extrabold sm:text-base">A personal turning point</p>
                </div>
                <Leaf size={22} className="shrink-0 text-golden-400" aria-hidden="true" />
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="flex flex-col gap-5"
          >
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-coral" />
              Why I started Krafery
            </span>
            <h2 className="font-heading text-display-md font-bold text-balance text-ink">
              A personal reset. A better kind of refreshment.
            </h2>
            <p className="text-base leading-relaxed text-ink/70 sm:text-lg">
              For years, my life revolved around food. As a chef and product developer, I spent
              countless hours in restaurant kitchens, tasting, creating, and celebrating food.
              Like many in hospitality, long days often ended with a few beers. Over time, a few
              became routine. I began to feel sluggish and realised I was creating great food for
              others while paying less attention to my own health.
            </p>
            <p className="text-base leading-relaxed text-ink/70 sm:text-lg">
              That became a turning point. I wasn&rsquo;t looking for another sugary soft drink
              or something that claimed to be healthy without delivering real value. I wanted
              something refreshing, enjoyable, and rooted in real ingredients. That search led me
              to fermentation.
            </p>
            <blockquote className="my-1 border-l-4 border-coral bg-white/70 px-5 py-4 font-heading text-lg font-semibold leading-relaxed text-forest-900 sm:px-6 sm:text-xl">
              &ldquo;I wanted something refreshing, enjoyable, and rooted in real ingredients.&rdquo;
            </blockquote>
            <p className="text-base leading-relaxed text-ink/70 sm:text-lg">
              The more I learned about live cultures, botanicals, fruits, herbs, and gut health,
              the more I saw how a drink could become part of a healthier daily routine. Krafery
              was born from that journey: a better choice for people who want to enjoy what they
              drink while feeling better, one bottle at a time.
            </p>
            <p className="text-sm font-extrabold uppercase tracking-[0.15em] text-forest-700">
              Krafery · Crafted for Life
            </p>
          </motion.div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-forest-900 py-20 text-cream-50 sm:py-28 lg:py-32">
        <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-coral/10 blur-3xl" />
        <div className="container-graab relative">
          <SectionHeading
            eyebrow="What we stand for"
            title="Five things we never compromise on."
            description="The choices behind every small batch, from the ingredients we use to the people who make it."
            align="center"
            light
          />

          <motion.div
            variants={staggerContainer(0.14, 0.08)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
          >
            {pillars.map((pillar, index) => (
              <motion.article
                key={pillar.title}
                variants={pillarCardMotion}
                whileHover={{ y: -7, scale: 1.02 }}
                className={`group flex min-h-64 flex-col rounded-[1.5rem] p-6 ${
                  index === 0
                    ? 'bg-golden-400 text-forest-900'
                    : 'border border-white/10 bg-white/[0.06] text-cream-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-display text-sm font-bold ${
                      index === 0 ? 'text-forest-900/55' : 'text-golden-400'
                    }`}
                  >
                    0{index + 1}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      index === 0 ? 'bg-coral' : 'bg-golden-400'
                    }`}
                  />
                </div>
                <h3 className="mt-auto pt-12 font-heading text-xl font-bold">{pillar.title}</h3>
                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    index === 0 ? 'text-forest-900/75' : 'text-cream-100/70'
                  }`}
                >
                  {pillar.desc}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="bg-cream-50 py-16 sm:py-24">
        <div className="container-graab">
          <div className="relative overflow-hidden rounded-[2rem] bg-coral-50 px-7 py-10 sm:rounded-[2.5rem] sm:px-12 sm:py-14 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:px-16">
            <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-golden-400/25 blur-2xl" />
            <div className="relative max-w-2xl">
              <span className="eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                Crafted for life
              </span>
              <h2 className="mt-4 font-heading text-display-md font-bold text-balance text-ink">
                Taste the difference real makes.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg">
                Find your flavour in our small-batch kombucha lineup.
              </p>
            </div>
            <div className="relative mt-8 lg:mt-0">
              <Button to="/shop" variant="primary" icon={ArrowRight}>
                Shop the lineup
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
