import Image from "next/image";
import { Button } from "@/components/Button";
import { AnimatedSection } from "@/components/AnimatedSection";
import { CheckCircle2, ChevronRight, Home, Building2, PaintBucket, Users } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 w-full h-full z-0">
          <Image
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000&auto=format&fit=crop"
            alt="Luxury Interior Design"
            fill
            priority
            className="object-cover animate-[ken-burns_20s_infinite_alternate]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30 w-full h-full" />
        </div>

        <div className="relative z-10 container mx-auto px-6 text-center text-white mt-16 animate-[fade-up_1s_ease-out_forwards]">
          <h1 className="text-5xl md:text-6xl font-serif font-medium mb-6 leading-tight max-w-4xl mx-auto drop-shadow-lg">
            We design spaces that elevate your lifestyle and increase property
            value
          </h1>
          <p className="text-lg md:text-xl text-stone-200 mb-10 max-w-2xl mx-auto font-light tracking-wide">
            Award-winning interior design firm specializing in premium
            residential and commercial projects in Lagos and beyond.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              href="/contact"
              variant="primary"
              className="w-full sm:w-auto bg-brand-gold text-brand-charcoal hover:bg-yellow-500 border-none px-8 py-4 text-base">
              Book Consultation
            </Button>
            <Button
              href="https://wa.me/2348001234567"
              variant="outline"
              className="w-full sm:w-auto text-white border-white hover:bg-white hover:text-brand-charcoal px-8 py-4 text-base">
              Chat on WhatsApp
            </Button>
          </div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="bg-brand-gray py-12 border-y border-stone-200">
        <div className="container mx-auto px-6">
          <p className="text-center text-sm uppercase tracking-widest text-brand-charcoal/60 font-semibold mb-8">
            Trusted by homeowners and businesses
          </p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-70 grayscale">
            {/* Logos placeholders */}
            <div className="text-xl font-serif font-bold text-black">
              VANGUARD
            </div>
            <div className="text-xl font-serif font-bold text-black">
              LUMINA
            </div>
            <div className="text-xl font-serif font-bold text-black">
              OPULENCE
            </div>
            <div className="text-xl font-serif font-bold text-black">
              ELEVATE
            </div>
          </div>
        </div>
      </section>

      {/* Style Showcase */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl font-serif text-brand-charcoal mb-6">
                Signature Styles
              </h2>
              <p className="text-stone-500 text-lg leading-relaxed">
                Discover our curated design expressions tailored to match your
                unique personality and spatial requirements.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                id: 1,
                title: "Modern Interior",
                desc: "Clean lines and functional minimalism.",
                img: "https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=800&auto=format&fit=crop",
              },
              {
                id: 2,
                title: "Contemporary",
                desc: "Fluid layouts with mixed premium textures.",
                img: "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?q=80&w=800&auto=format&fit=crop",
              },
              {
                id: 3,
                title: "Minimalist",
                desc: "Serene spaces focusing on essential elements.",
                img: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?q=80&w=800&auto=format&fit=crop",
              },
              {
                id: 4,
                title: "Luxury Finishes",
                desc: "Opulent materials with dramatic accents.",
                img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=800&auto=format&fit=crop",
              },
            ].map((style, i) => (
              <AnimatedSection key={style.id} delay={i * 100}>
                <div className="group relative overflow-hidden h-96 cursor-pointer">
                  <Image
                    src={style.img}
                    alt={style.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                    <h3 className="text-white text-2xl font-serif mb-2">
                      {style.title}
                    </h3>
                    <p className="text-stone-300 text-sm tracking-wide">
                      {style.desc}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Inspirations */}
      <section className="py-24 bg-brand-cream relative">
        <div className="container mx-auto px-6 lg:px-12">
          <AnimatedSection>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div className="max-w-xl">
                <h2 className="text-4xl md:text-5xl font-serif text-brand-charcoal mb-6">
                  Featured Projects
                </h2>
                <p className="text-stone-500 text-lg leading-relaxed">
                  Explore a selection of our recent transformations, showcasing
                  our commitment to excellence and attention to detail.
                </p>
              </div>
              <Button
                href="/services"
                variant="outline"
                className="shrink-0 flex items-center gap-2">
                View All Projects <ChevronRight size={16} />
              </Button>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                id: 1,
                title: "Modern 3-Bedroom Apartment",
                loc: "Ikoyi, Lagos",
                img: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=800&auto=format&fit=crop",
              },
              {
                id: 2,
                title: "Luxury Sky Penthouse",
                loc: "Victoria Island",
                img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
              },
              {
                id: 3,
                title: "Minimalist Smart Home",
                loc: "Lekki Phase 1",
                img: "https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=800&auto=format&fit=crop",
              },
            ].map((project, i) => (
              <AnimatedSection key={project.id} delay={i * 150}>
                <div className="group">
                  <div className="relative h-80 overflow-hidden mb-6">
                    <Image
                      src={project.img}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <h3 className="text-2xl font-serif text-brand-charcoal mb-2">
                    {project.title}
                  </h3>
                  <p className="text-brand-gold tracking-wide text-sm font-medium">
                    {project.loc}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Services Summary */}
      <section className="py-24 bg-brand-charcoal text-brand-cream">
        <div className="container mx-auto px-6 lg:px-12">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl font-serif mb-6">
                Our Expertise
              </h2>
              <p className="text-stone-300 text-lg leading-relaxed">
                Comprehensive interior architectures and decorative services
                designed to bring your vision to life from concept to
                completion.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Home size={32} />,
                title: "Residential Design",
                desc: "Bespoke designs for homes that reflect your personal taste and lifestyle.",
              },
              {
                icon: <Building2 size={32} />,
                title: "Commercial Design",
                desc: "Inspiring workspaces and retail environments that elevate your brand.",
              },
              {
                icon: <PaintBucket size={32} />,
                title: "Renovation",
                desc: "Complete remodeling and structural updates to refresh existing spaces.",
              },
              {
                icon: <Users size={32} />,
                title: "Consultation",
                desc: "Expert guidance for furniture selection, styling, and space planning.",
              },
            ].map((srv, i) => (
              <AnimatedSection key={srv.title} delay={i * 100}>
                <div className="border border-brand-cream/10 p-8 hover:bg-white/5 transition-colors duration-300 h-full">
                  <div className="text-brand-gold mb-6">{srv.icon}</div>
                  <h3 className="text-xl font-serif font-medium mb-4">
                    {srv.title}
                  </h3>
                  <p className="text-stone-400 text-sm leading-relaxed">
                    {srv.desc}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-serif text-brand-charcoal mb-16">
              How We Work
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto relative">
            <div className="hidden md:block absolute top-[20%] left-1/6 right-1/6 h-[1px] bg-brand-gray -z-10" />

            {[
              {
                step: "01",
                title: "Discovery",
                desc: "We meet to understand your vision, lifestyle requirements, and project budget.",
              },
              {
                step: "02",
                title: "Concept Design",
                desc: "Developing layouts, 3D renderings, and curating materials tailored to you.",
              },
              {
                step: "03",
                title: "Execution",
                desc: "Flawless implementation and styling by our expert team of contractors.",
              },
            ].map((step, i) => (
              <AnimatedSection key={step.step} delay={i * 150}>
                <div className="flex flex-col items-center bg-white">
                  <div className="w-16 h-16 rounded-full bg-brand-cream text-brand-gold flex items-center justify-center text-xl font-serif mb-6 shadow-sm border border-stone-100">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-serif text-brand-charcoal mb-4 font-bold">
                    {step.title}
                  </h3>
                  <p className="text-stone-500 text-sm leading-relaxed px-4">
                    {step.desc}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-brand-cream">
        <div className="container mx-auto px-6 lg:px-12">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-serif text-center text-brand-charcoal mb-16">
              Client Testimonials
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                author: "Sarah M.",
                role: "Homeowner",
                text: "LuxeSpace transformed our empty apartment into a stunning, warm home that we absolutely love. The attention to detail is unmatched.",
              },
              {
                author: "David T.",
                role: "CEO, TechFlow",
                text: "Our new office space has completely changed our team's dynamic. Professional, elegant, and highly functional design. Outstanding service.",
              },
              {
                author: "Amina B.",
                role: "Boutique Owner",
                text: "From the initial consultation to the final reveal, the team was incredible. They perfectly captured the luxurious aesthetic I wanted for my brand.",
              },
            ].map((t, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <div className="bg-white p-8 border border-stone-100 shadow-sm h-full flex flex-col">
                  <div className="flex text-brand-gold mb-6 gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg
                        key={star}
                        className="w-5 h-5 fill-current"
                        viewBox="0 0 24 24">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-stone-600 italic mb-8 grow leading-relaxed">
                    "{t.text}"
                  </p>
                  <div>
                    <h4 className="font-bold text-brand-charcoal">
                      {t.author}
                    </h4>
                    <span className="text-sm text-stone-500">{t.role}</span>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-brand-charcoal z-0" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600210492080-1a7e17fc3662?q=80&w=2000&auto=format&fit=crop')] opacity-20 bg-cover bg-center z-0 mix-blend-overlay" />

        <div className="relative z-10 container mx-auto px-6 text-center text-white">
          <AnimatedSection>
            <h2 className="text-5xl md:text-6xl font-serif mb-8 drop-shadow-md">
              Let’s design your dream space
            </h2>
            <p className="text-xl text-stone-200 mb-12 max-w-2xl mx-auto font-light">
              Schedule a consultation today and take the first step towards
              transforming your environment.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button
                href="/contact"
                className="w-full sm:w-auto bg-brand-gold text-brand-charcoal hover:bg-yellow-500 hover:text-brand-charcoal border-none px-10 py-5 text-lg font-medium">
                Book Consultation
              </Button>
              <Button
                href="https://wa.me/2348001234567"
                className="w-full sm:w-auto bg-transparent border border-white text-white hover:bg-white hover:text-brand-charcoal px-10 py-5 text-lg font-medium transition-colors">
                Chat on WhatsApp
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
