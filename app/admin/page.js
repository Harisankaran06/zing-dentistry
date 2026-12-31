'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  X,
  Phone,
  Clock,
  ChevronRight,
  ClipboardList,
  Users,
  CalendarCheck2,
  CheckCircle2,
  Circle,
  FileBarChart2,
  Sparkles,
} from 'lucide-react';
import { supabase } from '@/lib/supabaseClient';
import MonthlyReportButton from '@/components/MonthlyReportButton';

const chipStyle = {
  pending: 'bg-amber-50 text-amber-700 border border-amber-200/80',
  confirmed: 'bg-[#AA60C8]/10 text-[#944CB3] border border-[#AA60C8]/25',
  completed: 'bg-emerald-50 text-emerald-700 border border-emerald-200/80',
  cancelled: 'bg-gray-100 text-gray-500 border border-gray-200 line-through',
};

const accentBar = {
  pending: 'bg-amber-400',
  confirmed: 'bg-[#AA60C8]',
  completed: 'bg-emerald-500',
  cancelled: 'bg-gray-300',
};

const formatLocalDate = (d) => {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const getTodayStr = () => formatLocalDate(new Date());

const getGreeting = () => {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
};

export default function AdminPage() {
  const [session, setSession] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  const router = useRouter();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        router.push('/admin/login');
      } else {
        setSession(data.session);
      }
      setCheckingAuth(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!nextSession) router.push('/admin/login');
    });

    return () => listener?.subscription?.unsubscribe();
  }, [router]);

  useEffect(() => {
    if (session) {
      fetchAppointments();
    }
  }, [session]);

  const fetchAppointments = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('appointments')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) setAppointments(data);
    setLoading(false);
  };

  const ensurePatientForAppointment = async (appointment) => {
    if (appointment.patient_id) {
      const { error: updateError } = await supabase
        .from('patients')
        .update({ appointment_date: appointment.preferred_date })
        .eq('id', appointment.patient_id);

      if (updateError) console.error(updateError);
      return;
    }

    const { data: existingMatches, error: findError } = await supabase
      .from('patients')
      .select('id')
      .eq('contact_no', appointment.mobile_no)
      .limit(1);

    if (findError) {
      console.error(findError);
      return;
    }

    let patientId =
      existingMatches && existingMatches.length > 0 ? existingMatches[0].id : null;

    if (!patientId) {
      const { data: newPatient, error: insertError } = await supabase
        .from('patients')
        .insert({
          name: appointment.name,
          contact_no: appointment.mobile_no,
          appointment_date: appointment.preferred_date,
        })
        .select('id')
        .single();

      if (insertError) {
        console.error(insertError);
        return;
      }
      patientId = newPatient.id;
    } else {
      const { error: updateError } = await supabase
        .from('patients')
        .update({ appointment_date: appointment.preferred_date })
        .eq('id', patientId);

      if (updateError) console.error(updateError);
    }

    const { error: linkError } = await supabase
      .from('appointments')
      .update({ patient_id: patientId })
      .eq('id', appointment.id);

    if (linkError) {
      console.error(linkError);
      return;
    }

    setAppointments((prev) =>
      prev.map((a) => (a.id === appointment.id ? { ...a, patient_id: patientId } : a))
    );
  };

  const updateStatus = async (id, status) => {
    const appointment = appointments.find((a) => a.id === id);

    const { error } = await supabase.from('appointments').update({ status }).eq('id', id);
    if (error) return;

    setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
    setSelectedAppointment((prev) => (prev && prev.id === id ? { ...prev, status } : prev));

    if (status === 'confirmed' && appointment) {
      await ensurePatientForAppointment(appointment);
    }
  };

  if (checkingAuth) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-sm text-[#311B40]/60 font-medium">Loading dashboard…</p>
      </div>
    );
  }

  const todayStr = getTodayStr();
  const formattedToday = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const pendingRequestsCount = appointments.filter((a) => a.status === 'pending').length;

  // Today's Schedule only includes appointments confirmed on the Appointments page (or already completed today).
  const todaysAppointmentsList = appointments
    .filter(
      (a) =>
        a.preferred_date === todayStr &&
        (a.status === 'confirmed' || a.status === 'completed')
    )
    .sort((a, b) => (a.time_slot || '').localeCompare(b.time_slot || ''));

  const totalToday = todaysAppointmentsList.length;
  const doneToday = todaysAppointmentsList.filter((a) => a.status === 'completed').length;
  const pendingToday = totalToday - doneToday;

  const todaysCounts = [
    {
      label: 'Total',
      value: totalToday,
      bg: 'bg-[#FCF9FC]',
      text: 'text-[#311B40]',
      border: 'border-[#311B40]/10',
    },
    {
      label: 'Pending',
      value: pendingToday,
      bg: 'bg-amber-50/80',
      text: 'text-amber-700',
      border: 'border-amber-200/70',
    },
    {
      label: 'Done',
      value: doneToday,
      bg: 'bg-emerald-50/80',
      text: 'text-emerald-700',
      border: 'border-emerald-200/70',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Signature Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#311B40] via-[#6B368E] to-[#AA60C8] p-6 sm:p-8 text-white shadow-[0_18px_40px_rgba(49,27,64,0.22)]">
        <div className="pointer-events-none absolute -top-16 -right-12 w-56 h-56 rounded-full bg-[#AA60C8]/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-12 w-56 h-56 rounded-full bg-[#D69ADE]/30 blur-3xl" />

        <div className="relative flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase text-[#FFDFEF] bg-white/10 border border-white/15 px-3 py-1 rounded-full">
              <Sparkles className="w-3 h-3 text-[#D69ADE]" />
              {formattedToday}
            </span>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight pt-1">
              {getGreeting()}, Dr. Vidya
            </h1>
            <p className="text-xs sm:text-sm text-[#FFDFEF]/85">
              Zing Dentistry · Anna Nagar East, Chennai
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-2.5 text-center min-w-[92px]">
              <p className="text-xl font-bold tabular-nums leading-none">{totalToday}</p>
              <p className="text-[10px] uppercase tracking-wider text-[#EABDE6] mt-1">
                Today
              </p>
            </div>
            <Link
              href="/admin/appointments"
              className="bg-[#D69ADE] hover:bg-[#EABDE6] text-[#311B40] transition-colors rounded-2xl px-4 py-2.5 text-center min-w-[92px] shadow-md shadow-[#311B40]/20"
            >
              <p className="text-xl font-bold tabular-nums leading-none">
                {pendingRequestsCount}
              </p>
              <p className="text-[10px] uppercase tracking-wider font-semibold text-[#311B40]/80 mt-1">
                Requests
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Navigation Shortcuts */}
      <div className="grid grid-cols-2 gap-3.5 sm:gap-5">
        <Link
          href="/admin/appointments"
          className="group bg-white rounded-2xl p-4 sm:p-5 border border-[#311B40]/8 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-[#AA60C8]/10 text-[#AA60C8] flex items-center justify-center shrink-0">
              <ClipboardList className="w-5 h-5" strokeWidth={2} />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-[#311B40] truncate">Requests</p>
              <p className="text-[11px] text-gray-500 truncate">
                {pendingRequestsCount > 0
                  ? `${pendingRequestsCount} waiting review`
                  : 'All caught up'}
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[#AA60C8] group-hover:translate-x-0.5 transition-all shrink-0" />
        </Link>

        <Link
          href="/admin/patients"
          className="group bg-white rounded-2xl p-4 sm:p-5 border border-[#311B40]/8 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-[#FFDFEF]/60 text-[#311B40] flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" strokeWidth={2} />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-[#311B40] truncate">Patients</p>
              <p className="text-[11px] text-gray-500 truncate">View records</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[#311B40] group-hover:translate-x-0.5 transition-all shrink-0" />
        </Link>
      </div>

      {/* Today's Schedule */}
      <section className="bg-white rounded-3xl shadow-[0_6px_24px_rgba(49,27,64,0.06)] border border-[#311B40]/8 p-5 sm:p-7 space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#FCF9FC] text-[#311B40] flex items-center justify-center">
              <CalendarCheck2 className="w-4.5 h-4.5" strokeWidth={2} />
            </div>
            <div>
              <h2 className="text-lg font-serif font-bold text-[#311B40] leading-tight">
                Today&apos;s Schedule
              </h2>
              <p className="text-[11px] text-gray-500">Tap any booking to update status</p>
            </div>
          </div>
          <Link
            href="/admin/appointments"
            className="text-xs font-bold text-[#AA60C8] hover:text-[#944CB3] whitespace-nowrap"
          >
            All requests →
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
          {todaysCounts.map((c) => (
            <div
              key={c.label}
              className={`${c.bg} ${c.border} border rounded-2xl py-3 px-2 text-center`}
            >
              <p className={`text-xl font-bold tabular-nums leading-none ${c.text}`}>
                {c.value}
              </p>
              <p className="text-[11px] font-medium text-gray-500 mt-1.5">{c.label}</p>
            </div>
          ))}
        </div>

        {loading ? (
          <div className="py-8 text-center text-sm text-gray-400">Loading today&apos;s schedule…</div>
        ) : todaysAppointmentsList.length === 0 ? (
          <div className="py-10 px-4 text-center rounded-2xl bg-[#FCF9FC] border border-dashed border-[#311B40]/15">
            <CalendarCheck2 className="w-9 h-9 text-[#311B40]/25 mx-auto mb-2.5" />
            <p className="text-sm font-semibold text-[#311B40]">
              No confirmed appointments for today
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Confirm bookings on the Appointments page to add them here.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {todaysAppointmentsList.map((a) => {
              const isDone = a.status === 'completed';
              return (
                <div
                  key={a.id}
                  onClick={() => setSelectedAppointment(a)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setSelectedAppointment(a);
                  }}
                  className={`relative overflow-hidden flex items-center justify-between gap-3 rounded-2xl border p-4 pl-5 transition-all cursor-pointer ${
                    isDone
                      ? 'border-emerald-200/70 bg-emerald-50/40'
                      : 'border-[#311B40]/8 bg-[#FCF9FC] hover:bg-white hover:shadow-md hover:border-[#AA60C8]/30'
                  }`}
                >
                  <span
                    className={`absolute left-0 top-3 bottom-3 w-1 rounded-r-full ${
                      accentBar[a.status] || 'bg-gray-300'
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p
                        className={`text-sm font-bold truncate ${
                          isDone ? 'text-gray-500 line-through' : 'text-[#311B40]'
                        }`}
                      >
                        {a.name}
                      </p>
                      <span
                        className={`capitalize text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                          chipStyle[a.status] || 'bg-gray-50 text-gray-600 border border-gray-200'
                        }`}
                      >
                        {isDone ? 'Done' : 'Pending'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 mt-1 flex-wrap">
                      <span className="inline-flex items-center gap-1 font-medium text-[#311B40]/75">
                        <Clock className="w-3 h-3 text-[#AA60C8]" />
                        {a.time_slot}
                      </span>
                      <span className="text-gray-300">•</span>
                      <span className="truncate">{a.reason || 'General consultation'}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        updateStatus(a.id, isDone ? 'confirmed' : 'completed');
                      }}
                      aria-label={isDone ? `Mark ${a.name} not completed` : `Mark ${a.name} completed`}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                        isDone
                          ? 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700'
                          : 'bg-white text-[#311B40] border-[#311B40]/15 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-700'
                      }`}
                    >
                      {isDone ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Done</span>
                        </>
                      ) : (
                        <>
                          <Circle className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Done</span>
                        </>
                      )}
                    </button>

                    <a
                      href={`tel:${a.mobile_no}`}
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Call ${a.name}`}
                      className="w-9 h-9 rounded-full bg-white border border-[#311B40]/10 text-[#AA60C8] hover:bg-[#AA60C8] hover:text-white flex items-center justify-center shrink-0 transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Monthly Report Export Card */}
      <section className="bg-white rounded-3xl shadow-[0_6px_24px_rgba(49,27,64,0.05)] border border-[#311B40]/8 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[#311B40]/8 text-[#311B40] flex items-center justify-center shrink-0">
            <FileBarChart2 className="w-5 h-5" strokeWidth={2} />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-bold text-[#311B40]">
              Monthly Clinic Report
            </h2>
            <p className="text-xs text-gray-500">
              Export treatments and payments summary as PDF
            </p>
          </div>
        </div>
        <MonthlyReportButton />
      </section>

      {/* Appointment Detail Bottom Sheet (mobile) / Modal (desktop) */}
      {selectedAppointment && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#261333]/45 backdrop-blur-[2px] p-0 sm:p-4"
          onClick={() => setSelectedAppointment(null)}
        >
          <div
            className="bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl w-full sm:max-w-sm p-6 relative space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sm:hidden w-10 h-1 rounded-full bg-gray-200 mx-auto -mt-2 mb-2" />
            <button
              onClick={() => setSelectedAppointment(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 flex items-center justify-center"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            <div>
              <span
                className={`inline-block capitalize text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full mb-2 ${
                  chipStyle[selectedAppointment.status] ||
                  'bg-gray-100 text-gray-600 border border-gray-200'
                }`}
              >
                {selectedAppointment.status}
              </span>
              <p className="font-serif text-xl font-bold text-[#311B40]">
                {selectedAppointment.name}
              </p>
              <a
                href={`tel:${selectedAppointment.mobile_no}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#AA60C8] mt-1"
              >
                <Phone className="w-3.5 h-3.5" />
                {selectedAppointment.mobile_no}
              </a>
            </div>

            <dl className="space-y-2.5 text-sm bg-[#FCF9FC] border border-[#311B40]/8 rounded-2xl p-4">
              <div className="flex justify-between gap-2">
                <dt className="text-gray-500">Date &amp; Slot</dt>
                <dd className="text-[#311B40] font-medium text-right">
                  {selectedAppointment.preferred_date} · {selectedAppointment.time_slot}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-gray-500">Reason</dt>
                <dd className="text-[#311B40] font-medium text-right">
                  {selectedAppointment.reason || '—'}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-gray-500">Existing patient</dt>
                <dd className="text-[#311B40] font-medium">
                  {selectedAppointment.is_existing_patient ? 'Yes' : 'No'}
                </dd>
              </div>
            </dl>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                Update Status
              </label>
              <select
                value={selectedAppointment.status}
                onChange={(e) => updateStatus(selectedAppointment.id, e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm font-medium bg-white text-[#311B40] focus:outline-none focus:ring-2 focus:ring-[#AA60C8]/40"
              >
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
