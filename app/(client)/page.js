import Link from 'next/link';
import {
  Sparkles,
  Smile,
  Wand2,
  Zap,
  Wrench,
  Stethoscope,
  Baby,
  ShieldPlus,
  Gem,
  Star,
  CheckCircle2,
  Calendar,
  Phone,
  Shield,
  HeartHandshake,
  MapPin,
  Clock,
  ArrowRight,
  Award,
} from 'lucide-react';
import GalleryPreview from '@/components/GalleryPreview';
import Reveal from '@/components/Reveal';
import FAQSection from '@/components/FAQSection';
import FloatingQuickActions from '@/components/FloatingQuickActions';

export const metadata = {
  title: 'Dentist in Anna Nagar East, Chennai | Dental Clinic',
  description:
    'Looking for a trusted dentist in Anna Nagar East, Chennai? Zing Dentistry provides gentle root canals, laser teeth whitening, clear aligners & dental implants. Call +91 98415 84996.',
  alternates: {
    canonical: 'https://zingdentistry.in',
  },
  openGraph: {
    title: 'Dentist in Anna Nagar East, Chennai | Dental Clinic | Zing Dentistry',
    description:
      'Gentle dental clinic in Anna Nagar East, Chennai led by Dr. Vidya. Treatments include laser teeth whitening, microscopic root canals, clear aligners, and dental implants.',
    url: 'https://zingdentistry.in',
  },
};

const services = [
  {
    title: 'General Dentistry',
    slug: 'general-dentistry-chennai',
    desc: 'Checkups, digital X-rays, scaling, and preventive care.',
    icon: Smile,
  },
  {
    title: 'Laser Teeth Whitening',
    slug: 'laser-teeth-whitening-chennai',
    desc: 'Supervised in-office whitening to lift surface stains.',
    icon: Sparkles,
  },
  {
    title: 'Microscopic Root Canal',
    slug: 'root-canal-treatment-anna-nagar',
    desc: 'Precision endodontic care to preserve natural teeth.',
    icon: ShieldPlus,
  },
  {
    title: 'Clear Aligners & Braces',
    slug: 'clear-aligners-braces-chennai',
    desc: 'Discreet, comfortable alignment for teens and adults.',
    icon: Wrench,
    featured: true,
  },
  {
    title: 'Dental Implants',
    slug: 'dental-implants-chennai',
    desc: 'Natural-looking titanium tooth replacement.',
    icon: Zap,
  },
  {
    title: 'Smile Makeover & Veneers',
    slug: 'smile-makeover-veneers-chennai',
    desc: 'Custom veneers and bonding for balanced aesthetics.',
    icon: Wand2,
  },
  {
    title: 'Pediatric Dentistry',
    slug: 'pediatric-dentistry-chennai',
    desc: 'Calm, child-friendly visits for kids and teens.',
    icon: Baby,
  },
  {
    title: 'Oral Surgery & Wisdom Teeth',
    slug: 'oral-surgery-wisdom-teeth-chennai',
    desc: 'Wisdom tooth removal with supportive aftercare.',
    icon: Stethoscope,
  },
  {
    title: 'Porcelain Veneers & Crowns',
    slug: 'porcelain-crowns-bridges-chennai',
    desc: 'Durable ceramic caps matched to your natural shade.',
    icon: Gem,
  },
];

const testimonials = [
  {
    name: 'Priya Sundaram',
    tag: 'Root Canal',
    text: 'Dr. Vidya and the staff made my root canal treatment so comfortable. Spotless, modern, and welcoming.',
  },
  {
    name: 'Arun Kumar',
    tag: 'Whitening',
    text: 'Got laser teeth whitening done before my wedding. Very happy with the clean, natural result.',
  },
  {
    name: 'Meena & Family',
    tag: 'Pediatric Care',
    text: 'My 6-year-old used to be scared of dentists. Zing Dentistry made her feel completely safe and happy.',
  },
];

const highlights = [
  { icon: Award, title: '4+ Years', desc: 'Experience' },
  { icon: Shield, title: 'Sterile Care', desc: 'Strict Safety' },
  { icon: HeartHandshake, title: 'Gentle Care', desc: 'Patient-First' },
  { icon: Smile, title: 'Family Care', desc: 'All Ages' },
];

export default function Home() {
  return (
    <main className="relative overflow-hidden bg-[#FCF9FC] text-[#311B40]">
      <FloatingQuickActions />

      {/* Hero Section — Soft Editorial Orchid */}
      <section className="relative py-16 sm:py-24 bg-gradient-to-br from-[#FCF9FC] via-[#FFDFEF]/55 to-[#EABDE6]/35 overflow-hidden border-b border-[#EABDE6]/40">
        <div className="absolute -top-24 right-0 w-96 h-96 bg-[#D69ADE]/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 left-0 w-80 h-80 bg-[#FFDFEF]/70 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 text-center lg:text-left space-y-6">
              <Reveal>
                <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur border border-[#EABDE6] px-4 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-wider text-[#AA60C8]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Anna Nagar East, Chennai</span>
                </div>
              </Reveal>

              <Reveal delay={80}>
                <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-serif font-bold tracking-tight text-[#311B40] leading-[1.12]">
                  Dental Clinic in{' '}
                  <span className="text-[#AA60C8]">Anna Nagar East, Chennai</span>
                </h1>
              </Reveal>

              <Reveal delay={130}>
                <p className="text-base sm:text-lg text-[#311B40]/70 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                  Gentle, modern dentistry for your whole family — from cleanings and whitening to root canals, aligners, and implants.
                </p>
              </Reveal>

              <Reveal delay={180}>
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
                  <Link
                    href="/book"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#AA60C8] hover:bg-[#944CB3] text-white font-semibold text-sm px-8 py-3.5 rounded-full transition-all shadow-md shadow-[#AA60C8]/25 hover:-translate-y-0.5"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Appointment</span>
                  </Link>

                  <a
                    href="tel:+919841584996"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/90 hover:bg-white text-[#311B40] font-semibold text-sm px-7 py-3.5 rounded-full border border-[#EABDE6] transition-all"
                  >
                    <Phone className="w-4 h-4 text-[#AA60C8]" />
                    <span>+91 98415 84996</span>
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Right Clinic Snapshot Card */}
            <div className="lg:col-span-5">
              <Reveal delay={160}>
                <div className="mx-auto max-w-md bg-white/85 backdrop-blur-lg border border-[#EABDE6]/70 rounded-3xl p-6 sm:p-7 shadow-[0_20px_50px_rgba(170,96,200,0.12)] space-y-5">
                  <div className="flex items-center justify-between border-b border-[#EABDE6]/40 pb-4">
                    <div>
                      <p className="text-lg font-serif font-bold text-[#311B40]">Zing Dentistry</p>
                      <p className="text-xs text-[#311B40]/60">Dr. Vidya (BDS)</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-[#FFDFEF]/60 text-[#311B40] px-3 py-1 rounded-full border border-[#EABDE6]">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      Mon–Sat
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {highlights.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.title}
                          className="bg-[#FCF9FC] border border-[#EABDE6]/50 rounded-2xl p-3.5"
                        >
                          <Icon className="w-5 h-5 text-[#AA60C8] mb-2" strokeWidth={1.8} />
                          <p className="text-sm font-bold text-[#311B40]">{item.title}</p>
                          <p className="text-[11px] text-[#311B40]/60">{item.desc}</p>
                        </div>
                      );
                    })}
                  </div>

                  <div className="pt-2 border-t border-[#EABDE6]/40 flex items-center justify-between text-xs text-[#311B40]/70">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#AA60C8]" />
                      10 AM – 8 PM · Sun by appt
                    </span>
                    <span className="flex items-center gap-1 font-semibold text-[#311B40]">
                      <MapPin className="w-3.5 h-3.5 text-[#AA60C8]" />
                      Anna Nagar East
                    </span>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid — Concise & Scannable */}
      <section id="services" className="py-16 sm:py-20 scroll-mt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-xl mx-auto mb-12">
              <span className="text-[#AA60C8] text-[11px] font-bold uppercase tracking-wider bg-[#FFDFEF]/60 px-3 py-1 rounded-full border border-[#EABDE6]">
                Treatments
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#311B40] mt-3">
                Our Dental Services
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.title} delay={i * 40}>
                  <Link
                    href={`/services/${s.slug}`}
                    className={`group block bg-white rounded-3xl p-6 h-full transition-all duration-300 border hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(170,96,200,0.12)] ${
                      s.featured
                        ? 'border-[#D69ADE] ring-1 ring-[#D69ADE]/40'
                        : 'border-[#EABDE6]/55 hover:border-[#D69ADE]'
                    }`}
                  >
                    <div className="w-11 h-11 rounded-2xl bg-[#FFDFEF]/65 text-[#AA60C8] flex items-center justify-center border border-[#EABDE6]/70 mb-4">
                      <Icon className="w-5 h-5" strokeWidth={1.8} />
                    </div>

                    <h3 className="font-serif font-bold text-lg text-[#311B40] group-hover:text-[#AA60C8] transition-colors mb-1.5">
                      {s.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#311B40]/65 leading-relaxed mb-4">
                      {s.desc}
                    </p>

                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#AA60C8]">
                      Learn more
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#311B40] hover:text-[#AA60C8] bg-white border border-[#EABDE6] hover:border-[#D69ADE] px-6 py-3 rounded-full transition-all shadow-xs"
            >
              <span>View All Treatments</span>
              <ArrowRight className="w-4 h-4 text-[#AA60C8]" />
            </Link>
          </div>
        </div>
      </section>

      {/* Meet Dr. Vidya */}
      <section
        id="about"
        className="py-16 sm:py-20 bg-gradient-to-br from-[#FFDFEF]/45 via-[#FCF9FC] to-[#EABDE6]/35 border-y border-[#EABDE6]/45 scroll-mt-20"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal className="md:col-span-5">
              <div className="relative mx-auto max-w-xs sm:max-w-sm">
                <div className="absolute -inset-2 bg-gradient-to-br from-[#D69ADE]/45 to-[#FFDFEF]/70 rounded-[28px] blur-xl" />
                <img
                  src="/images/img.new.PNG"
                  alt="Dr. Vidya, Chief Dental Surgeon at Zing Dentistry clinic in Anna Nagar East, Chennai"
                  className="relative block rounded-3xl shadow-xl border-4 border-white w-full aspect-[4/5] object-cover object-[50%_15%]"
                />
              </div>
            </Reveal>

            <Reveal delay={80} className="md:col-span-7 space-y-5 text-center md:text-left">
              <span className="inline-block text-[#AA60C8] text-[11px] font-bold uppercase tracking-wider bg-white px-3 py-1 rounded-full border border-[#EABDE6]">
                Lead Dentist
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#311B40]">
                Dr. Vidya <span className="text-[#AA60C8]">(BDS)</span>
              </h2>
              <p className="text-sm sm:text-base text-[#311B40]/75 leading-relaxed max-w-lg mx-auto md:mx-0">
                4+ years of clinical experience delivering calm, transparent dental care — with a special focus on clear aligners and orthodontics for families in Anna Nagar East and Chennai.
              </p>

              <div className="space-y-2.5 pt-1 text-left max-w-md mx-auto md:mx-0">
                {[
                  'Special focus on clear aligners & orthodontics',
                  'Aesthetic, preventive & endodontic dentistry',
                  'Gentle care tailored for children and adults',
                  'Strict sterilization with single-use packs',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm text-[#311B40]/85">
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#AA60C8] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3">
                <Link
                  href="/book"
                  className="inline-flex items-center gap-2 bg-[#AA60C8] hover:bg-[#944CB3] text-white text-sm font-semibold px-7 py-3.5 rounded-full transition-all shadow-md shadow-[#AA60C8]/25 hover:-translate-y-0.5"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Consult Dr. Vidya</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Real Smile Transformations */}
      <section id="transformations" className="py-16 sm:py-20 scroll-mt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-xl mx-auto mb-12">
              <span className="text-[#AA60C8] text-[11px] font-bold uppercase tracking-wider bg-[#FFDFEF]/60 px-3 py-1 rounded-full border border-[#EABDE6]">
                Before &amp; After
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#311B40] mt-3">
                Real Patient Results
              </h2>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <GalleryPreview />
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-20 bg-white border-y border-[#EABDE6]/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-xl mx-auto mb-12">
              <span className="text-[#AA60C8] text-[11px] font-bold uppercase tracking-wider bg-[#FFDFEF]/60 px-3 py-1 rounded-full border border-[#EABDE6]">
                Reviews
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#311B40] mt-3">
                Patient Stories
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 80}>
                <div className="bg-[#FCF9FC] border border-[#EABDE6]/60 rounded-3xl p-6 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-0.5 mb-3">
                      {[...Array(5)].map((_, rIdx) => (
                        <Star key={rIdx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-[#311B40]/80 text-sm leading-relaxed mb-5">
                      &ldquo;{t.text}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#EABDE6]/40 flex items-center justify-between gap-2">
                    <p className="font-serif font-bold text-[#311B40] text-sm">{t.name}</p>
                    <span className="text-[10px] bg-white text-[#AA60C8] border border-[#EABDE6] px-2.5 py-0.5 rounded-full font-semibold">
                      {t.tag}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <div id="faq" className="scroll-mt-20">
        <FAQSection />
      </div>

      {/* Contact Strip */}
      <section id="contact" className="py-12 bg-[#FCF9FC] border-t border-[#EABDE6]/45 scroll-mt-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="bg-white border border-[#EABDE6]/60 rounded-2xl p-5">
            <MapPin className="w-5 h-5 text-[#AA60C8] mx-auto mb-2" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#311B40]/55 mb-1">
              Location
            </h3>
            <p className="text-sm font-medium text-[#311B40]">Anna Nagar East, Chennai</p>
          </div>

          <div className="bg-white border border-[#EABDE6]/60 rounded-2xl p-5">
            <Clock className="w-5 h-5 text-[#AA60C8] mx-auto mb-2" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#311B40]/55 mb-1">
              Hours
            </h3>
            <p className="text-sm font-medium text-[#311B40]">Mon–Sat · 10:00 AM – 8:00 PM</p>
            <p className="text-xs text-[#311B40]/60 mt-0.5">Sun: By appointment only</p>
          </div>

          <div className="bg-white border border-[#EABDE6]/60 rounded-2xl p-5">
            <Phone className="w-5 h-5 text-[#AA60C8] mx-auto mb-2" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#311B40]/55 mb-1">
              Phone
            </h3>
            <a
              href="tel:+919841584996"
              className="text-sm font-semibold text-[#AA60C8] hover:text-[#311B40] transition-colors"
            >
              +91 98415 84996
            </a>
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#AA60C8] via-[#C37FD4] to-[#D69ADE] py-16 text-white text-center">
        <div className="max-w-2xl mx-auto px-4 relative z-10">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-3">
              Ready for Your Next Visit?
            </h2>
            <p className="text-white/90 text-sm sm:text-base mb-8">
              Book your consultation with Dr. Vidya in Anna Nagar East.
            </p>
            <Link
              href="/book"
              className="inline-flex items-center gap-2 bg-[#311B40] hover:bg-[#46275B] text-white font-semibold text-sm px-8 py-4 rounded-full shadow-lg transition-transform hover:scale-105"
            >
              <Calendar className="w-4 h-4 text-[#D69ADE]" />
              <span>Book Appointment</span>
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
