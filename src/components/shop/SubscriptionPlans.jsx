import { motion } from 'framer-motion'
import { ArrowUpRight, CalendarDays, CreditCard, Package, Truck } from 'lucide-react'
import { fadeUp, viewportOnce } from '../../hooks/useScrollAnimation'

const plans = [
  { name: 'Starter', bottles: 6, price: 279, total: 1674, savings: 120 },
  { name: 'Value', bottles: 12, price: 230, total: 2760, savings: 828 },
  { name: 'Best Value', bottles: 24, price: 210, total: 5040, savings: 2136, featured: true },
]

const conditions = [
  { icon: CalendarDays, text: 'Flavour orders by Tuesday' },
  { icon: Package, text: 'Delivery unlocks at 2 bottles' },
  { icon: Truck, text: 'Delivered within a week' },
  { icon: Package, text: 'Subscription cannot be clubbed' },
]

function getPlanEnquiryHref(plan) {
  const total = new Intl.NumberFormat('en-IN').format(plan.total)
  const message = `Hi GRAAB! I'd like to enquire about the ${plan.name} monthly subscription: ${plan.bottles} bottles at ₹${plan.price} per bottle, ₹${total} total including GST.`

  return `https://wa.me/918310942465?text=${encodeURIComponent(message)}`
}

export default function SubscriptionPlans() {
  return (
    <section className="relative overflow-hidden bg-cream-50 py-20 sm:py-28">
      <div className="container-graab">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center"
        >
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-coral" />
            Monthly Subscription
          </span>
          <h2 className="font-heading text-display-md font-bold text-balance text-ink">
            Sip more. Save more.
          </h2>
          <p className="text-base leading-relaxed text-ink/70 sm:text-lg">
            Choose a monthly bundle that fits your fridge. Every plan includes GST in the total price.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.article
              key={plan.name}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              transition={{ delay: index * 0.1 }}
              className={`relative flex flex-col rounded-[2rem] border p-6 shadow-soft sm:p-8 ${
                plan.featured
                  ? 'border-coral/50 bg-[#FFF1EF]'
                  : 'border-forest-100 bg-white'
              }`}
            >
              {plan.featured && (
                <span className="absolute right-6 top-6 rounded-pill bg-coral px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                  Best value
                </span>
              )}
              <h3 className="font-heading text-xl font-bold text-ink">{plan.name}</h3>
              <p className="mt-1 text-sm text-ink/60">{plan.bottles} bottles each month</p>

              <div className="mt-7 border-y border-ink/10 py-5">
                <p className="text-sm font-medium text-ink/60">Effective price per bottle</p>
                <p className="mt-1 font-heading text-4xl font-bold text-forest-600">
                  ₹{plan.price}
                </p>
                <div className="mt-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-ink/50">Monthly total · incl. GST</p>
                    <p className="mt-1 font-heading text-xl font-semibold text-ink">
                      ₹{new Intl.NumberFormat('en-IN').format(plan.total)}
                    </p>
                  </div>
                  <span className="rounded-pill bg-[#E8EDC1] px-3 py-2 text-sm font-bold text-forest-900">
                    Save ₹{plan.savings}
                  </span>
                </div>
              </div>

              <a
                href={getPlanEnquiryHref(plan)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-6 w-full !px-4 !py-3"
                aria-label={`Enquire about the ${plan.name} subscription on WhatsApp`}
              >
                Enquire on WhatsApp
                <ArrowUpRight size={17} />
              </a>
            </motion.article>
          ))}
        </div>

        <div className="mt-8 grid gap-3 rounded-[2rem] bg-[#F0F3D5] p-5 sm:grid-cols-2 lg:grid-cols-4 lg:p-6">
          {conditions.map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-3 rounded-2xl px-2 py-2 text-forest-900">
              <Icon size={24} className="shrink-0 text-forest-600" aria-hidden="true" />
              <p className="text-sm font-semibold leading-snug">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-col gap-4 rounded-[2rem] bg-[#FFE4CF] p-5 sm:flex-row sm:items-center sm:px-8 sm:py-6">
          <div className="flex shrink-0 items-center gap-3 sm:w-[42%]">
            <CreditCard size={28} className="shrink-0 text-forest-700" aria-hidden="true" />
            <p className="font-heading font-bold text-forest-900">
              Payment terms <span className="font-medium">(monthly subscription)</span>
            </p>
          </div>
          <div className="border-t border-forest-900/20 pt-4 text-sm leading-relaxed text-forest-900 sm:border-l sm:border-t-0 sm:py-1 sm:pl-6">
            <p>
              <strong>50%</strong> on order confirmation, with the remaining <strong>50%</strong>{' '}
              due before delivery.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
