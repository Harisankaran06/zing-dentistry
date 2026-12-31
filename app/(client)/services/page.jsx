import Link from 'next/link';
import { SERVICES } from '@/lib/servicesData';
import {
  Sparkles,
  Smile,
  ShieldPlus,
  Zap,
  Wrench,
  Wand2,
  Baby,
  Stethoscope,
  Gem,
  Calendar,
  Phone,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

const iconMap = {
  'Microscopic Root Canal': ShieldPlus,
  'Laser Teeth Whitening': Sparkles,
  'Clear Aligners & Braces': Wrench,
  'Dental Implants': Zap,
  'General & Preventive Dentistry': Smile,
  'Smile Makeover & Porcelain Veneers': Wand2,
  'Pediatric Dentistry': Baby,
  'Wisdom Tooth Removal & Minor Oral Surgery': Stethoscope,
  'Porcelain Veneers & Ceramic Crowns': Gem,
};

export const metadata = {
  title: 'Dental Services in Anna Nagar East, Chennai',
  description:
    'Comprehensive dental treatments at Zing Dentistry in Anna Nagar East, Chennai. Laser teeth whitening, microscopic root canal, clear aligners, dental implants & pediatric care.',
  alternates: {
    canonical: 'https://zingdentistry.in/services',
  },
  openGraph: {
    title: 'Dental Services in Anna Nagar East, Chennai | Zing Dentistry',
    description:
      'Explore gentle dental treatments at Zing Dentistry, Anna Nagar East, Chennai. Microscopic root canals, laser whitening, invisible aligners & dental implants.',
    url: 'https://zingdentistry.in/services',
    type: 'website',
  },
};

export default function ServicesPage() {
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: SERVICES.map((service, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: service.title,
      url: `https://zingdentistry.in/services/${service.slug}`,
      description: service.shortDesc,
    })),
  };

  return (
    <main className="bg-[#FCF9FC] min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />

      {/* Hero Header */}
      <section className="bg-gradient-to-b from-[#311B40] via-[#241131] to-[#311B40] text-white py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="text-xs text-[#EABDE6] mb-4 flex items-center justify-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#AA60C8] font-semibold">Services</span>
          </nav>

          <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-[#D69ADE] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Modern Dental Care · Anna Nagar East, Chennai</span>
          </span>

          <h1 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-white mb-4">
            Dental Treatments & Services in{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#AA60C8] via-[#D69ADE] to-[#FFDFEF]">
              Anna Nagar East, Chennai
            </span>
          </h1>

          <p className="text-sm sm:text-base text-[#FFDFEF]/90 max-w-2xl mx-auto font-light leading-relaxed">
            From preventive family checkups and laser whitening to microscopic root canals and invisible aligners, Zing Dentistry provides gentle, transparent dental care for patients of all ages.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 bg-[#AA60C8] hover:bg-[#944CB3] text-white font-bold text-sm px-7 py-3.5 rounded-full transition-transform hover:scale-105 shadow-lg"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Consultation</span>
            </Link>
            <a
              href="tel:+919841584996"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm px-6 py-3.5 rounded-full border border-white/20 backdrop-blur-md transition-colors"
            >
              <Phone className="w-4 h-4 text-[#AA60C8]" />
              <span>Call +91 98415 84996</span>
            </a>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((s) => {
              const Icon = iconMap[s.title] || Smile;
              return (
                <article
                  key={s.slug}
                  className="bg-white rounded-2xl p-7 shadow-sm border border-[#EABDE6]/60 hover:border-[#AA60C8]/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-[#FFDFEF]/45 text-[#311B40] flex items-center justify-center border border-[#EABDE6]/70">
                        <Icon className="w-6 h-6 text-[#AA60C8]" strokeWidth={1.75} />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#311B40] bg-[#FCF9FC] border border-[#EABDE6]/60 px-3 py-1 rounded-full">
                        {s.badge}
                      </span>
                    </div>

                    <h2 className="font-serif font-bold text-xl text-[#311B40] mb-3">
                      <Link
                        href={`/services/${s.slug}`}
                        className="hover:text-[#AA60C8] transition-colors"
                      >
                        {s.title}
                      </Link>
                    </h2>

                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6">
                      {s.shortDesc}
                    </p>

                    <div className="space-y-2 mb-6">
                      {s.benefits.slice(0, 2).map((b, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-gray-700">
                          <CheckCircle2 className="w-4 h-4 text-[#AA60C8] shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#EABDE6]/35 flex items-center justify-between">
                    <Link
                      href={`/services/${s.slug}`}
                      className="text-xs font-bold text-[#311B40] hover:text-[#AA60C8] flex items-center gap-1 group"
                    >
                      Read Guide <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <Link
                      href="/book"
                      className="text-xs font-bold text-[#AA60C8] hover:text-[#944CB3]"
                    >
                      Book Visit →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Local Assurance Strip */}
      <section className="bg-white border-t border-[#EABDE6]/60 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#311B40] mb-3">
            Why Patients in Anna Nagar Trust Zing Dentistry
          </h2>
          <p className="text-sm text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Conveniently located in Anna Nagar East, Chennai, Dr. Vidya and team combine hospital-grade sterilization, advanced dental equipment, and gentle techniques to ensure every visit is comfortable and reassuring.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/book"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#AA60C8] hover:bg-[#944CB3] text-white font-bold px-8 py-3.5 rounded-full shadow-md transition-transform hover:scale-105"
            >
              <Calendar className="w-4 h-4" />
              <span>Schedule Your Visit</span>
            </Link>
            <a
              href="tel:+919841584996"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#FFDFEF]/45 hover:bg-[#EABDE6]/70 text-[#311B40] font-semibold px-7 py-3.5 rounded-full border border-[#EABDE6] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#AA60C8]" />
              <span>Direct Call: +91 98415 84996</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

