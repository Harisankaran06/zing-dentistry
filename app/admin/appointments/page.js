'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Phone, Calendar, RefreshCw, UserCheck } from 'lucide-react';
import { supabase } from '@/lib/supabaseClient';

const STATUS_BADGE = {
  pending: 'bg-amber-50 text-amber-700 border border-amber-200',
  confirmed: 'bg-[#AA60C8]/10 text-[#AA60C8] border border-[#AA60C8]/30',
  cancelled: 'bg-gray-100 text-gray-500 border border-gray-200',
};

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'pending', label: 'Pending' },
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'cancelled', label: 'Cancelled' },
];

export default function AdminAppointmentsPage() {
  const [session, setSession] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [updatingId, setUpdatingId] = useState(null);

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

  // Finds a matching patient by mobile number, or creates a new one,
  // then links the appointment to that patient via patient_id.
  // Also keeps the patient's appointment_date in sync with this appointment.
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
    setUpdatingId(id);

    const { error } = await supabase.from('appointments').update({ status }).eq('id', id);
    if (!error) {
      setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
      if (status === 'confirmed' && appointment) {
        await ensurePatientForAppointment(appointment);
      }
    }
    setUpdatingId(null);
  };

  if (checkingAuth) {
    return <p className="text-center py-20 text-gray-500">Checking session…</p>;
  }

  const visibleAppointments = appointments.filter((a) => a.status !== 'completed');

  const counts = {
    all: visibleAppointments.length,
    pending: visibleAppointments.filter((a) => a.status === 'pending').length,
    confirmed: visibleAppointments.filter((a) => a.status === 'confirmed').length,
    cancelled: visibleAppointments.filter((a) => a.status === 'cancelled').length,
  };

  const filteredAppointments =
    filter === 'all'
      ? visibleAppointments
      : visibleAppointments.filter((a) => a.status === filter);

  return (
    <div className="max-w-5xl mx-auto space-y-5 sm:space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#AA60C8]">
            Zing Dentistry · Bookings
          </p>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#311B40] mt-0.5">
            Appointments
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            Review, call, and confirm incoming booking requests
          </p>
        </div>

        <button
          type="button"
          onClick={fetchAppointments}
          disabled={loading}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-white border border-[#311B40]/10 shadow-sm text-xs sm:text-sm font-semibold text-[#311B40] hover:bg-[#FFDFEF]/40 transition-colors disabled:opacity-60 shrink-0"
        >
          <RefreshCw className={`w-4 h-4 text-[#AA60C8] ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {FILTERS.map((f) => {
          const active = filter === f.key;
          return (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors border ${
                active
                  ? 'bg-[#311B40] text-white border-[#311B40]'
                  : 'bg-white text-[#311B40] border-[#EABDE6]/60 hover:bg-[#FFDFEF]/40'
              }`}
            >
              <span>{f.label}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                  active ? 'bg-white/20 text-white' : 'bg-[#FCF9FC] text-[#311B40]/70'
                }`}
              >
                {counts[f.key]}
              </span>
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl border border-[#EABDE6]/60 p-8 text-center text-gray-500 text-sm">
          Loading appointment requests…
        </div>
      ) : filteredAppointments.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#EABDE6]/60 p-8 text-center text-gray-500 text-sm">
          No {filter === 'all' ? '' : filter} appointment requests found.
        </div>
      ) : (
        <>
          {/* Mobile Card Layout */}
          <div className="md:hidden space-y-3">
            {filteredAppointments.map((a) => (
              <div
                key={a.id}
                className="bg-white rounded-2xl shadow-sm border border-[#EABDE6]/60 p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-semibold text-[#311B40] text-base truncate">{a.name}</p>
                    <a
                      href={`tel:${a.mobile_no}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#AA60C8] mt-0.5"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      {a.mobile_no}
                    </a>
                  </div>

                  <span
                    className={`shrink-0 capitalize text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                      STATUS_BADGE[a.status] || 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {a.status}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs text-gray-600">
                  <span className="inline-flex items-center gap-1 bg-[#FCF9FC] border border-[#EABDE6]/60 rounded-lg px-2.5 py-1">
                    <Calendar className="w-3.5 h-3.5 text-[#311B40]/70" />
                    {a.preferred_date} · {a.time_slot}
                  </span>

                  {a.is_existing_patient && (
                    <span className="inline-flex items-center gap-1 bg-[#FFDFEF]/40 text-purple-700 border border-[#EABDE6]/60 rounded-lg px-2 py-1">
                      <UserCheck className="w-3.5 h-3.5" />
                      Existing
                    </span>
                  )}
                </div>

                {a.reason && (
                  <p className="text-xs text-gray-600 bg-gray-50 rounded-lg px-3 py-2">
                    <span className="font-medium text-gray-700">Reason: </span>
                    {a.reason}
                  </p>
                )}

                <div className="flex items-center gap-2 pt-1 border-t border-[#EABDE6]/35">
                  <a
                    href={`tel:${a.mobile_no}`}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFDFEF]/40 text-[#311B40] text-xs font-semibold border border-[#EABDE6]/60"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#AA60C8]" />
                    Call
                  </a>

                  <select
                    value={a.status}
                    disabled={updatingId === a.id}
                    onChange={(e) => updateStatus(a.id, e.target.value)}
                    aria-label={`Update status for ${a.name}`}
                    className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-xs font-medium bg-white text-[#311B40] focus:outline-none focus:ring-2 focus:ring-[#AA60C8]/40 disabled:opacity-60"
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table Layout */}
          <div className="hidden md:block bg-white rounded-3xl shadow-sm border border-[#311B40]/8 p-6 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b border-[#EABDE6]/60">
                  <th className="py-2 pr-4">Name</th>
                  <th className="py-2 pr-4">Mobile</th>
                  <th className="py-2 pr-4">Date / Slot</th>
                  <th className="py-2 pr-4">Reason</th>
                  <th className="py-2 pr-4">Existing?</th>
                  <th className="py-2 pr-4">Status</th>
                  <th className="py-2 pr-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredAppointments.map((a) => (
                  <tr key={a.id} className="border-b border-[#EABDE6]/35 last:border-0">
                    <td className="py-3 pr-4 font-medium text-[#311B40]">{a.name}</td>
                    <td className="py-3 pr-4">
                      <a href={`tel:${a.mobile_no}`} className="hover:text-[#AA60C8]">
                        {a.mobile_no}
                      </a>
                    </td>
                    <td className="py-3 pr-4 whitespace-nowrap">
                      {a.preferred_date} · {a.time_slot}
                    </td>
                    <td className="py-3 pr-4 text-gray-600">{a.reason || '—'}</td>
                    <td className="py-3 pr-4">{a.is_existing_patient ? 'Yes' : 'No'}</td>
                    <td className="py-3 pr-4">
                      <span
                        className={`inline-block capitalize text-xs font-medium px-2.5 py-0.5 rounded-full ${
                          STATUS_BADGE[a.status] || 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {a.status}
                      </span>
                    </td>
                    <td className="py-3 pr-4">
                      <select
                        value={a.status}
                        disabled={updatingId === a.id}
                        onChange={(e) => updateStatus(a.id, e.target.value)}
                        className="border border-gray-200 rounded-lg px-2 py-1 text-sm bg-white disabled:opacity-60"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

