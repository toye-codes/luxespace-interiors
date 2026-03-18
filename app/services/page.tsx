import Image from "next/image";
import { Button } from "@/components/Button";
import { AnimatedSection } from "@/components/AnimatedSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | LuxeSpace Interiors",
  description: "Comprehensive interior design services including residential, commercial, renovation, and consultation.",
};

export default function ServicesPage() {
  const services = [
    {
      id: "residential",
      title: "Residential Interior Design",
      desc: "Transform your house into a bespoke home. We handle full-scale residential projects from spatial planning to final styling.",
      benefits: [
        "Custom furniture curation",
        "Lighting & electrical plans",
        "Bespoke kitchen & bath design",
        "Turnkey execution",
      ],
      img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: "commercial",
      title: "Commercial Interior Design",
      desc: "Create immersive brand experiences through physical spaces. We design offices, boutiques, and hospitality venues that inspire.",
      benefits: [
        "Brand identity integration",
        "Ergonomic workspace optimization",
        "Retail flow planning",
        "Commercial-grade sourcing",
      ],
      img: "https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: "renovation",
      title: "Renovation & Remodeling",
      desc: "Breathe new life into outdated structures. Our renovation services cover everything from demolition to architectural finishes.",
      benefits: [
        "Structural layout changes",
        "Plumbing & electrical updates",
        "Material specification",
        "Contractor management",
      ],
      img: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: "consultation",
      title: "Design Consultation",
      desc: "Need expert direction without a full-service commitment? Our consultation sessions provide you with actionable design strategies.",
      benefits: [
        "Color palette selection",
        "Layout recommendations",
        "Styling & accessorizing advice",
        "Material mood boards",
      ],
      img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=800&auto=format&fit=crop",
    },
  ];

  return (
    <div className="pt-24 pb-16 min-h-screen bg-brand-cream">
      {/* Header */}
      <section className="container mx-auto px-6 lg:px-12 py-16 text-center">
        <AnimatedSection>
          <h1 className="text-5xl md:text-6xl font-serif text-brand-charcoal mb-6">Our Services</h1>
          <p className="text-xl text-stone-600 max-w-2xl mx-auto font-light">
            End-to-end design solutions tailored to your space, aesthetic preferences, and lifestyle needs.
          </p>
        </AnimatedSection>
      </section>

      {/* Services List */}
      <section className="container mx-auto px-6 lg:px-12 py-12">
        <div className="flex flex-col gap-24">
          {services.map((service, index) => (
            <AnimatedSection key={service.id}>
              <div className={`flex flex-col md:flex-row gap-12 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                
                <div className="w-full md:w-1/2 relative h-100">
                  <Image src={service.img} alt={service.title} fill className="object-cover shadow-xl" />
                </div>
                
                <div className="w-full md:w-1/2">
                  <h2 className="text-3xl font-serif text-brand-charcoal mb-4">{service.title}</h2>
                  <p className="text-stone-600 mb-8 leading-relaxed text-lg">{service.desc}</p>
                  
                  <div className="mb-8">
                    <h3 className="font-semibold text-brand-charcoal uppercase tracking-wider text-sm mb-4">Key Benefits</h3>
                    <ul className="space-y-3">
                      {service.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-center text-stone-600 gap-3">
                          <span className="w-1.5 h-1.5 bg-brand-gold rounded-full shrink-0"/>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Pricing / CTA */}
      <section className="container mx-auto px-6 lg:px-12 mt-24 mb-12">
        <AnimatedSection>
          <div className="bg-brand-charcoal text-brand-cream p-12 text-center shadow-2xl">
            <h2 className="text-3xl font-serif mb-4">Ready to start your project?</h2>
            <p className="text-stone-300 mb-2 max-w-lg mx-auto">
              Our full-service interior design projects typically start from <strong className="text-white font-serif text-xl border-b border-brand-gold pb-1 ml-1 mr-1">₦5,000,000</strong>.
            </p>
            <p className="text-stone-400 text-sm mb-8">Consultation fees apply separately. Final quotes depend on scope and materials.</p>
            <Button href="/contact" className="bg-brand-gold text-brand-charcoal hover:bg-yellow-500 font-medium px-8 py-4">
              Request a Quote
            </Button>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
}
