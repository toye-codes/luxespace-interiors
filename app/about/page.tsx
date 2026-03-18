import Image from "next/image";
import { Award, Gem, Clock, Users } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | LuxeSpace Interiors",
  description: "Learn about our award-winning interior design philosophy and the expert team behind LuxeSpace Interiors.",
};

export default function AboutPage() {
  return (
    <div className="pt-24 pb-16 min-h-screen">
      {/* Hero */}
      <section className="container mx-auto px-6 lg:px-12 py-12 md:py-24">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-serif text-brand-charcoal mb-6">Redefining Space & Form</h1>
            <p className="text-xl text-stone-500 leading-relaxed font-light">
              We are a premier interior architecture and design firm dedicated to creating sophisticated spaces that inspire and elevate everyday living.
            </p>
          </div>
        </AnimatedSection>
      </section>

      {/* Story Image Section */}
      <section className="container mx-auto px-6 lg:px-12 mb-24">
        <AnimatedSection delay={200}>
          <div className="relative h-[60vh] w-full overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop"
              alt="LuxeSpace Design Team"
              fill
              className="object-cover"
            />
          </div>
        </AnimatedSection>
      </section>

      {/* Philosophy */}
      <section className="bg-brand-cream py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <h2 className="text-4xl font-serif text-brand-charcoal mb-6">Our Philosophy</h2>
              <p className="text-stone-600 mb-6 leading-relaxed">
                At LuxeSpace Interiors, we believe that your environment profoundly impacts your quality of life. Since our founding, our mission has been to bridge the gap between uncompromising luxury and profound livability.
              </p>
              <p className="text-stone-600 leading-relaxed">
                We approach every project as a unique narrative. By blending timeless design principles with contemporary innovations, we curate spaces that not only look exquisite but intuitively serve the people who inhabit them.
              </p>
            </AnimatedSection>
            
            <AnimatedSection delay={200}>
              <div className="relative h-[500px] w-full border border-brand-gold/20 p-4">
                <div className="relative h-full w-full">
                  <Image
                    src="https://images.unsplash.com/photo-1600210491369-e753d80a41f3?q=80&w=800&auto=format&fit=crop"
                    alt="Interior Details"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-serif text-center text-brand-charcoal mb-16">Why Choose LuxeSpace</h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Award className="w-8 h-8"/>, title: "Award-Winning", desc: "Recognized for excellence in premium residential design across West Africa." },
              { icon: <Gem className="w-8 h-8"/>, title: "Sourced Materials", desc: "Access to exclusive global vendors for custom furniture and rare materials." },
              { icon: <Users className="w-8 h-8"/>, title: "Expert Team", desc: "A curated team of architects, designers, and master craftsmen." },
              { icon: <Clock className="w-8 h-8"/>, title: "On-Time Delivery", desc: "Meticulous project management ensuring timelines are strictly adhered to." },
            ].map((feature, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <div className="p-8 border border-stone-100 hover:shadow-lg transition-shadow bg-brand-gray/30 h-full">
                  <div className="text-brand-gold mb-6">{feature.icon}</div>
                  <h3 className="text-xl font-serif text-brand-charcoal font-medium mb-3">{feature.title}</h3>
                  <p className="text-stone-500 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
