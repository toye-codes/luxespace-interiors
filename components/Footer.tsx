import Link from "next/link";
import { Instagram, Facebook, Linkedin, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-brand-charcoal text-brand-cream pt-20 pb-10">
      <div className="container mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-brand-cream/20 pb-12">
        {/* Brand */}
        <div className="md:col-span-1">
          <Link href="/" className="text-2xl font-serif font-bold tracking-tight inline-block mb-4">
            LuxeSpace
          </Link>
          <p className="text-stone-300 text-sm leading-relaxed mb-6">
            We design spaces that elevate your lifestyle and increase property value. 
            Premium interior design for residential and commercial spaces.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-brand-gold transition-colors"><Instagram size={20} /></a>
            <a href="#" className="hover:text-brand-gold transition-colors"><Facebook size={20} /></a>
            <a href="#" className="hover:text-brand-gold transition-colors"><Linkedin size={20} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-medium text-lg mb-6">Quick Links</h4>
          <ul className="space-y-3 text-sm text-stone-300">
            <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-medium text-lg mb-6">Services</h4>
          <ul className="space-y-3 text-sm text-stone-300">
            <li>Residential Design</li>
            <li>Commercial Spaces</li>
            <li>Renovation & Remodeling</li>
            <li>Design Consultation</li>
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h4 className="font-medium text-lg mb-6">Contact</h4>
          <ul className="space-y-4 text-sm text-stone-300">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="shrink-0 text-brand-gold" />
              <span>Victoria Island, Lagos, Nigeria</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-brand-gold" />
              <span>+234 800 123 4567</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-brand-gold" />
              <span>hello@luxespace.com.ng</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-stone-400">
        <p>&copy; {new Date().getFullYear()} LuxeSpace Interiors. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
