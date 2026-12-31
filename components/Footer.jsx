import Link from 'next/link';
import { MapPin, Phone, Clock, Calendar } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#311B40] text-[#FFDFEF]/85">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Clinic Intro */}
          <div className="space-y-3">
            <h3 className="text-white font-serif font-bold text-xl">Zing Dentistry</h3>
            <p className="text-xs text-[#EABDE6]/80 leading-relaxed">
              Modern family dental clinic in Anna Nagar East, Chennai led by Dr. Vidya.
            </p>
            <div className="pt-2">
              <Link
                href="/book"
                className="inline-flex items-center gap-1.5 bg-[#D69ADE] hover:bg-[#EABDE6] text-[#311B40] text-xs font-bold px-4 py-2 rounded-full transition-colors"
              >
                <Calendar className="w-3.5 h-3.5" /> Book Visit
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-xs mb-3 uppercase tracking-wider">
              Explore
            </h4>
            <ul className="space-y-2 text-xs text-[#EABDE6]/80">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/book" className="hover:text-white transition-colors">
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-white transition-colors">
                  Meet Dr. Vidya
                </Link>
              </li>
              <li>
                <Link href="/#transformations" className="hover:text-white transition-colors">
                  Results
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Key Treatments */}
          <div>
            <h4 className="text-white font-semibold text-xs mb-3 uppercase tracking-wider">
              Treatments
            </h4>
            <ul className="space-y-2 text-xs text-[#EABDE6]/80">
              <li>
                <Link
                  href="/services/root-canal-treatment-anna-nagar"
                  className="hover:text-white transition-colors"
                >
                  Root Canal Treatment
                </Link>
              </li>
              <li>
                <Link
                  href="/services/laser-teeth-whitening-chennai"
                  className="hover:text-white transition-colors"
                >
                  Teeth Whitening
                </Link>
              </li>
              <li>
                <Link
                  href="/services/clear-aligners-braces-chennai"
                  className="hover:text-white transition-colors"
                >
                  Clear Aligners &amp; Braces
                </Link>
              </li>
              <li>
                <Link
                  href="/services/dental-implants-chennai"
                  className="hover:text-white transition-colors"
                >
                  Dental Implants
                </Link>
              </li>
              <li>
                <Link
                  href="/services/general-dentistry-chennai"
                  className="hover:text-white transition-colors"
                >
                  General Dentistry
                </Link>
              </li>
              <li>
                <Link
                  href="/services/pediatric-dentistry-chennai"
                  className="hover:text-white transition-colors"
                >
                  Pediatric Dentistry
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-xs mb-3 uppercase tracking-wider">
              Visit Us
            </h4>
            <ul className="space-y-2.5 text-xs text-[#EABDE6]/85">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D69ADE] shrink-0 mt-0.5" />
                <span>Anna Nagar East, Chennai, Tamil Nadu</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#D69ADE] shrink-0 mt-0.5" />
                <span>
                  Mon–Sat · 10:00 AM – 8:00 PM
                  <br />
                  <span className="text-[#EABDE6]/65">Sun: By appointment only</span>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-[#D69ADE] shrink-0 mt-0.5" />
                <a
                  href="tel:+919841584996"
                  className="text-white font-semibold hover:text-[#D69ADE] transition-colors"
                >
                  +91 98415 84996
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#EABDE6]/65 gap-3">
          <p>© {new Date().getFullYear()} Zing Dentistry · Anna Nagar East, Chennai.</p>
          <Link
            href="/admin/login"
            rel="nofollow"
            className="text-xs text-[#EABDE6]/55 hover:text-white transition-colors"
          >
            Admin Portal
          </Link>
        </div>
      </div>
    </footer>
  );
}
