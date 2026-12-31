'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Clock, Phone, MapPin, ArrowLeft, CheckCircle2, Calendar } from 'lucide-react';

const TIME_SLOTS = ['Morning 10-1', 'Afternoon 1-4', 'Evening 4-8'];

export default function BookPage() {
  const [form, setForm] = useState({
    name: '',
    mobile_no: '',
    preferred_date: '',
    time_slot: TIME_SLOTS[0],
    reason: '',
    is_existing_patient: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setLoading(false);
        setError(json.error || "Couldn't send your request. Please try again or call +91 98415 84996.");
        return;
      }
    } catch {
      setLoading(false);
      setError("Couldn't send your request. Please try again or call +91 98415 84996.");
      return;
    }

    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-[#FCF9FC] via-[#FFDFEF]/50 to-[#EABDE6]/30 px-4 py-16">
        <div className="bg-white rounded-3xl shadow-[0_20px_50px_rgba(170,96,200,0.14)] border border-[#EABDE6]/70 p-8 sm:p-10 max-w-md w-full text-center space-y-5">
          <div className="w-16 h-16 bg-[#FFDFEF]/70 text-[#AA60C8] rounded-full flex items-center justify-center mx-auto border border-[#EABDE6]">
            <CheckCircle2 className="w-8 h-8" strokeWidth={2} />
          </div>
          <div>
            <h1 className="text-2xl font-serif font-bold text-[#311B40] mb-2">
              Request Received
            </h1>
            <p className="text-[#311B40]/70 text-sm leading-relaxed">
              Thank you! Our team will call you shortly to confirm your slot with Dr. Vidya.
            </p>
          </div>
          <div className="bg-[#FCF9FC] border border-[#EABDE6]/50 rounded-2xl p-4 text-xs text-[#311B40]/70 space-y-1">
            <p className="font-semibold text-[#311B40]">Zing Dentistry · Anna Nagar East</p>
            <a href="tel:+919841584996" className="text-[#AA60C8] font-semibold inline-block">
              +91 98415 84996
            </a>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#AA60C8] hover:text-[#311B40] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#FCF9FC] via-[#FFDFEF]/45 to-[#EABDE6]/25 py-12 px-4 sm:px-6">
      <div className="max-w-lg mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#311B40]/60 hover:text-[#AA60C8] mb-5 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
        </Link>

        <div className="bg-white rounded-3xl shadow-[0_20px_50px_rgba(170,96,200,0.12)] border border-[#EABDE6]/70 overflow-hidden">
          {/* Soft Orchid Card Header */}
          <div className="bg-gradient-to-r from-[#AA60C8] to-[#D69ADE] px-6 sm:px-8 py-6 text-white">
            <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full mb-3">
              <Calendar className="w-3 h-3" /> Quick Booking
            </span>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold">
              Book an Appointment
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/90">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> Anna Nagar East
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> Mon–Sat · 10 AM – 8 PM · Sun: By appointment
              </span>
              <a href="tel:+919841584996" className="flex items-center gap-1 font-semibold underline-offset-2 hover:underline">
                <Phone className="w-3.5 h-3.5" /> +91 98415 84996
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#311B40] mb-1.5">
                Full Name *
              </label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full border border-[#EABDE6]/80 bg-[#FCF9FC] focus:bg-white rounded-xl px-4 py-3 text-sm text-[#311B40] placeholder:text-[#311B40]/35 focus:outline-none focus:border-[#AA60C8] focus:ring-2 focus:ring-[#D69ADE]/40 transition-all"
                placeholder="Your full name"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#311B40] mb-1.5">
                Mobile Number *
              </label>
              <input
                type="tel"
                value={form.mobile_no}
                onChange={(e) => setForm({ ...form, mobile_no: e.target.value })}
                className="w-full border border-[#EABDE6]/80 bg-[#FCF9FC] focus:bg-white rounded-xl px-4 py-3 text-sm text-[#311B40] placeholder:text-[#311B40]/35 focus:outline-none focus:border-[#AA60C8] focus:ring-2 focus:ring-[#D69ADE]/40 transition-all"
                placeholder="e.g. 98415 84996"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#311B40] mb-1.5">
                  Preferred Date *
                </label>
                <input
                  type="date"
                  value={form.preferred_date}
                  onChange={(e) => setForm({ ...form, preferred_date: e.target.value })}
                  className="w-full border border-[#EABDE6]/80 bg-[#FCF9FC] focus:bg-white rounded-xl px-4 py-3 text-sm text-[#311B40] focus:outline-none focus:border-[#AA60C8] focus:ring-2 focus:ring-[#D69ADE]/40 transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#311B40] mb-1.5">
                  Time Slot *
                </label>
                <select
                  value={form.time_slot}
                  onChange={(e) => setForm({ ...form, time_slot: e.target.value })}
                  className="w-full border border-[#EABDE6]/80 bg-[#FCF9FC] focus:bg-white rounded-xl px-4 py-3 text-sm text-[#311B40] focus:outline-none focus:border-[#AA60C8] focus:ring-2 focus:ring-[#D69ADE]/40 transition-all"
                >
                  {TIME_SLOTS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#311B40] mb-1.5">
                Reason for Visit <span className="text-[#311B40]/40 font-normal">(Optional)</span>
              </label>
              <textarea
                value={form.reason}
                onChange={(e) => setForm({ ...form, reason: e.target.value })}
                className="w-full border border-[#EABDE6]/80 bg-[#FCF9FC] focus:bg-white rounded-xl px-4 py-3 text-sm text-[#311B40] placeholder:text-[#311B40]/35 focus:outline-none focus:border-[#AA60C8] focus:ring-2 focus:ring-[#D69ADE]/40 transition-all"
                rows={3}
                placeholder="Checkup, cleaning, toothache, whitening, aligners..."
              />
            </div>

            <label className="flex items-center gap-2.5 text-xs text-[#311B40]/75 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={form.is_existing_patient}
                onChange={(e) => setForm({ ...form, is_existing_patient: e.target.checked })}
                className="w-4 h-4 rounded accent-[#AA60C8]"
              />
              <span>I&apos;m an existing patient</span>
            </label>

            {error && (
              <p className="text-xs text-red-600 bg-red-50 border border-red-200 p-3 rounded-xl">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#AA60C8] hover:bg-[#944CB3] text-white font-semibold text-sm py-3.5 rounded-full transition-all duration-200 disabled:opacity-60 shadow-md shadow-[#AA60C8]/25 hover:-translate-y-0.5"
            >
              {loading ? 'Sending Request…' : 'Request Appointment'}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
