'use client';
import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { generateMonthlyReport } from '@/lib/generateMonthlyReport';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

// Formats a Date using its LOCAL year/month/day (no UTC conversion,
// so no off-by-one-day bug in timezones ahead of UTC like IST).
const formatLocalDate = (d) => {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export default function MonthlyReportButton() {
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [year, setYear] = useState(now.getFullYear());
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    setLoading(true);
    try {
      const startDate = formatLocalDate(new Date(year, month - 1, 1));
      const endDate = formatLocalDate(new Date(year, month, 0));

      const { data, error } = await supabase
        .from('visits')
        .select('visit_date, treatment_done, payment_mode, amount_paid, patients(name)')
        .gte('visit_date', startDate)
        .lte('visit_date', endDate)
        .order('visit_date', { ascending: true });

      if (error) {
        alert(error.message);
        return;
      }

      if (!data || data.length === 0) {
        alert('No visits found for the selected month.');
        return;
      }

      const visits = data.map((v) => ({
        patient_name: v.patients?.name,
        visit_date: v.visit_date,
        treatment_done: v.treatment_done,
        payment_mode: v.payment_mode,
        amount_paid: v.amount_paid,
      }));

      const monthLabel = MONTHS[month - 1] + ' ' + year;
      await generateMonthlyReport(visits, monthLabel);
    } catch (err) {
      alert('Something went wrong while generating the report.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 bg-white border border-[#311B40]/10 shadow-sm rounded-2xl p-1.5 w-full sm:w-auto">
      <div className="flex items-center flex-1 sm:flex-initial">
        <select
          value={month}
          onChange={(e) => setMonth(Number(e.target.value))}
          aria-label="Report month"
          className="text-xs sm:text-sm font-medium text-[#311B40] bg-transparent focus:outline-none px-2.5 py-1.5 cursor-pointer"
        >
          {MONTHS.map((m, i) => (
            <option key={m} value={i + 1}>
              {m}
            </option>
          ))}
        </select>
        <select
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          aria-label="Report year"
          className="text-xs sm:text-sm font-medium text-[#311B40] bg-transparent focus:outline-none px-2.5 py-1.5 border-l border-[#311B40]/10 cursor-pointer"
        >
          {[year - 1, year, year + 1].map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>
      <button
        onClick={handleDownload}
        disabled={loading}
        className="bg-[#311B40] hover:bg-[#261333] text-white px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold disabled:opacity-50 whitespace-nowrap transition-colors shadow-sm"
      >
        {loading ? 'Generating...' : 'Download Report'}
      </button>
    </div>
  );
}