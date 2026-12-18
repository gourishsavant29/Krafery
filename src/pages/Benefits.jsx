import SEO from '../components/layout/SEO'
import SectionHeading from '../components/ui/SectionHeading'
import OrganicBlob from '../components/ui/OrganicBlob'
import Benefits from '../components/home/Benefits'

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
          <SectionHeading
            eyebrow="Benefits"
            title="What every bottle brings to the table"
            description="Kombucha isn't a trend for us — it's a functional, fermented drink with real, tastable benefits."
          />
        </div>
      </section>

      <Benefits />
    </>
  )
}
