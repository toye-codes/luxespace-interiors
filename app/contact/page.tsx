"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { AnimatedSection } from "@/components/AnimatedSection";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      alert("Thank you for reaching out! Our team will contact you shortly.");
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="pt-24 pb-16 min-h-screen bg-white">
      {/* Header */}
      <section className="container mx-auto px-6 lg:px-12 py-16 text-center">
        <AnimatedSection>
          <h1 className="text-5xl md:text-6xl font-serif text-brand-charcoal mb-6">Get in Touch</h1>
          <p className="text-xl text-stone-500 max-w-2xl mx-auto font-light">
            We’d love to hear about your space. Reach out to schedule a consultation or request a project estimate.
          </p>
        </AnimatedSection>
      </section>

      <section className="container mx-auto px-6 lg:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Contact Details */}
          <AnimatedSection>
            <div>
              <h2 className="text-3xl font-serif text-brand-charcoal mb-6">Contact Information</h2>
              <p className="text-stone-600 mb-10 leading-relaxed">
                Whether you're looking for a complete home renovation or commercial interior styling, our team is ready to assist you. Drop us a message or visit our studio in Lagos.
              </p>

              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-4">
                  <div className="bg-brand-cream p-3 text-brand-gold mt-1"><MapPin size={24} /></div>
                  <div>
                    <h4 className="font-bold text-brand-charcoal text-lg mb-1">Our Studio</h4>
                    <p className="text-stone-600">14 Luxury Avenue, Victoria Island<br/>Lagos, Nigeria</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-brand-cream p-3 text-brand-gold mt-1"><Phone size={24} /></div>
                  <div>
                    <h4 className="font-bold text-brand-charcoal text-lg mb-1">Phone</h4>
                    <p className="text-stone-600">+234 800 123 4567<br/>Mon - Fri, 9am - 5pm</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-brand-cream p-3 text-brand-gold mt-1"><Mail size={24} /></div>
                  <div>
                    <h4 className="font-bold text-brand-charcoal text-lg mb-1">Email</h4>
                    <p className="text-stone-600">hello@luxespace.com.ng</p>
                  </div>
                </div>
              </div>

              <div className="bg-brand-cream p-8 border border-stone-200">
                <h4 className="font-bold text-brand-charcoal mb-4">Prefer instant chat?</h4>
                <a 
                  href="https://wa.me/2348001234567" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded hover:bg-[#1DA851] transition-colors font-medium"
                >
                  <MessageCircle size={20} /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </AnimatedSection>

          {/* Form */}
          <AnimatedSection delay={200}>
            <div className="bg-white border border-stone-200 p-8 shadow-xl">
              <h2 className="text-2xl font-serif text-brand-charcoal mb-8">Send a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-brand-charcoal mb-2">Full Name</label>
                  <input required type="text" id="name" className="w-full border border-stone-300 px-4 py-3 focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-colors" placeholder="e.g. Adebayo Smith" />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-brand-charcoal mb-2">Phone Number</label>
                  <input required type="tel" id="phone" className="w-full border border-stone-300 px-4 py-3 focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-colors" placeholder="e.g. +234..." />
                </div>
                
                <div>
                  <label htmlFor="type" className="block text-sm font-medium text-brand-charcoal mb-2">Project Type</label>
                  <select id="type" className="w-full border border-stone-300 px-4 py-3 focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-colors bg-white">
                    <option value="residential">Residential Design</option>
                    <option value="commercial">Commercial Design</option>
                    <option value="renovation">Renovation</option>
                    <option value="consultation">Consultation Only</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="budget" className="block text-sm font-medium text-brand-charcoal mb-2">Budget Range</label>
                  <select id="budget" className="w-full border border-stone-300 px-4 py-3 focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-colors bg-white">
                    <option value="under5m">Under ₦5,000,000</option>
                    <option value="5m-15m">₦5,000,000 - ₦15,000,000</option>
                    <option value="15m-50m">₦15,000,000 - ₦50,000,000</option>
                    <option value="over50m">Over ₦50,000,000</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="details" className="block text-sm font-medium text-brand-charcoal mb-2">Project Details</label>
                  <textarea id="details" rows={4} className="w-full border border-stone-300 px-4 py-3 focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-colors resize-none" placeholder="Briefly describe your space and vision..."></textarea>
                </div>
                
                <Button type="submit" disabled={isSubmitting} className="w-full bg-brand-charcoal text-brand-cream py-4 hover:bg-black font-medium disabled:opacity-70">
                  {isSubmitting ? "Sending..." : "Submit Inquiry"}
                </Button>

              </form>
            </div>
          </AnimatedSection>
          
        </div>
      </section>
    </div>
  );
}
