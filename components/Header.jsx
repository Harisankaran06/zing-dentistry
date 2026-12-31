'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Calendar, Clock, MapPin, Menu, X } from 'lucide-react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    { href: '/#about', label: 'Doctor' },
    { href: '/#transformations', label: 'Results' },
    { href: '/#faq', label: 'FAQ' },
    { href: '/#contact', label: 'Contact' },
  ];

  return (
    <>
      {/* Subtle Top Info Bar */}
      <div className="bg-[#311B40] text-white/90 text-[11px] py-2 px-4 hidden sm:block">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#D69ADE]" />
              Anna Nagar East, Chennai
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#D69ADE]" />
              Mon–Sat · 10:00 AM – 8:00 PM · Sun: By appointment
            </span>
          </div>

          <a
            href="tel:+919841584996"
            className="flex items-center gap-1.5 font-semibold text-[#FFDFEF] hover:text-white transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#D69ADE]" />
            +91 98415 84996
          </a>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#EABDE6]/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-[72px]">
            {/* Logo */}
            <Link href="/" className="flex items-center h-full py-1.5">
              <Image
                src="/logo/logo.new.PNG"
                alt="Zing Dentistry - Dental Clinic in Anna Nagar East, Chennai"
                width={170}
                height={180}
                className="h-12 w-auto object-contain"
                priority
              />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-[#311B40]/80 hover:text-[#AA60C8] transition-colors relative py-1 group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#D69ADE] transition-all duration-300 group-hover:w-full rounded-full" />
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="tel:+919841584996"
                className="flex items-center gap-1.5 text-xs font-semibold text-[#311B40] hover:text-[#AA60C8] transition-colors py-2 px-3.5 rounded-full border border-[#EABDE6] hover:bg-[#FFDFEF]/40"
              >
                <Phone className="w-3.5 h-3.5 text-[#AA60C8]" />
                <span>Call</span>
              </a>

              <Link
                href="/book"
                className="flex items-center gap-2 bg-[#AA60C8] hover:bg-[#944CB3] text-white text-xs font-semibold px-5 py-2.5 rounded-full transition-all shadow-sm hover:shadow-md"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Visit</span>
              </Link>
            </div>

            {/* Mobile Menu Trigger */}
            <button
              className="lg:hidden p-2 rounded-xl text-[#311B40] hover:bg-[#FFDFEF]/50 transition-colors focus:outline-none"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Drawer */}
          {menuOpen && (
            <div className="lg:hidden py-4 border-t border-[#EABDE6]/50 flex flex-col gap-1.5">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-[#311B40] hover:text-[#AA60C8] py-2.5 px-3 rounded-xl hover:bg-[#FFDFEF]/40 transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}

              <div className="pt-3 flex flex-col gap-2">
                <a
                  href="tel:+919841584996"
                  className="flex items-center justify-center gap-2 text-sm font-semibold text-[#311B40] py-2.5 rounded-full border border-[#EABDE6] bg-[#FFDFEF]/30"
                >
                  <Phone className="w-4 h-4 text-[#AA60C8]" />
                  +91 98415 84996
                </a>

                <Link
                  href="/book"
                  className="flex items-center justify-center gap-2 bg-[#AA60C8] text-white text-sm font-semibold py-3 rounded-full shadow-sm"
                  onClick={() => setMenuOpen(false)}
                >
                  <Calendar className="w-4 h-4" />
                  Book Appointment
                </Link>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
