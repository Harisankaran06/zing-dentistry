'use client';
import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Plus, Search, User, Phone, Calendar, ArrowRight, Trash2, X } from 'lucide-react';
import { supabase } from '@/lib/supabaseClient';
import AddPatientModal from '@/components/admin/AddPatientModal';

function PatientsListContent() {
  const [session, setSession] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [patients, setPatients] = useState([]);
  const [query, setQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [patientToDelete, setPatientToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) router.push('/admin/login');
      else setSession(data.session);
      setCheckingAuth(false);
    });
  }, [router]);

  useEffect(() => {
    const q = searchParams.get('query');
    if (q !== null) {
      setQuery(q);
    }
  }, [searchParams]);

  useEffect(() => {
    if (session) fetchPatients();
  }, [session]);

  const fetchPatients = async () => {
    const { data, error } = await supabase
      .from('patients')
      .select('*, visits(count)')
      .order('created_at', { ascending: false });
    if (!error && data) setPatients(data);
  };

  const handleConfirmDelete = async () => {
    if (!patientToDelete) return;
    setDeleting(true);
    setDeleteError('');

    try {
      // Unlink any appointments referencing this patient to avoid FK constraint error.
      await supabase
        .from('appointments')
        .update({ patient_id: null })
        .eq('patient_id', patientToDelete.id);

      // Best-effort cleanup of stored patient images.
      const { data: imgs } = await supabase
        .from('images')
        .select('storage_path')
        .eq('patient_id', patientToDelete.id);
      if (imgs && imgs.length > 0) {
        const paths = imgs.map((i) => i.storage_path).filter(Boolean);
        if (paths.length > 0) {
          await supabase.storage.from('patient-images').remove(paths);
        }
      }

      const { error } = await supabase
        .from('patients')
        .delete()
        .eq('id', patientToDelete.id);

      if (error) {
        setDeleteError(error.message || 'Could not delete patient.');
        setDeleting(false);
        return;
      }

      setPatients((prev) => prev.filter((p) => p.id !== patientToDelete.id));
      setPatientToDelete(null);
    } catch (err) {
      setDeleteError(err?.message || 'Could not delete patient.');
    } finally {
      setDeleting(false);
    }
  };

  const filtered = patients.filter((p) => {
    const q = query.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      (p.contact_no && p.contact_no.includes(q)) ||
      (p.occupation && p.occupation.toLowerCase().includes(q))
    );
  });

  if (checkingAuth) return <p className="text-center py-20 text-gray-500">Checking session…</p>;

  return (
    <div className="max-w-5xl mx-auto space-y-5 sm:space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#AA60C8]">
            Zing Dentistry · Directory
          </p>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#311B40] mt-0.5">
            Patients
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            {patients.length} registered patient{patients.length === 1 ? '' : 's'}
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 bg-[#AA60C8] hover:bg-[#944CB3] text-white font-semibold px-4 sm:px-5 py-2.5 rounded-2xl text-sm transition-all shadow-md shadow-[#AA60C8]/25 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Patient</span>
        </button>
      </div>

      {/* Search Strip */}
      <div className="bg-white rounded-2xl p-2 shadow-sm border border-[#311B40]/8 flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            placeholder="Search by name, phone, or occupation..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl bg-[#FCF9FC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#AA60C8]/30 transition-colors"
          />
        </div>
        {query && (
          <button
            onClick={() => setQuery('')}
            className="text-xs font-medium text-gray-500 hover:text-[#311B40] px-3 py-2"
          >
            Clear
          </button>
        )}
      </div>

      {/* Patients List */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-3xl shadow-sm border border-[#311B40]/8 p-12 text-center">
          <User className="w-10 h-10 text-[#311B40]/25 mx-auto mb-3" />
          <p className="text-[#311B40] font-semibold">No patients found</p>
          <p className="text-sm text-gray-400 mt-1">
            {query ? 'Try matching a different search term' : 'Get started by adding your first patient'}
          </p>
          {!query && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="mt-4 inline-flex items-center gap-2 bg-[#AA60C8] text-white font-semibold px-5 py-2.5 rounded-2xl text-sm shadow-sm"
            >
              <Plus className="w-4 h-4" />
              Add Patient
            </button>
          )}
        </div>
      ) : (
        <>
          {/* Mobile Card Layout */}
          <div className="md:hidden space-y-3">
            {filtered.map((p) => {
              const visitCount = p.visits?.[0]?.count ?? 0;
              return (
                <div
                  key={p.id}
                  className="bg-white rounded-2xl shadow-sm border border-[#311B40]/8 p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#311B40] to-[#AA60C8] text-white font-bold flex items-center justify-center text-sm shrink-0 shadow-xs">
                        {p.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <Link
                          href={`/admin/patients/${p.id}`}
                          className="font-bold text-[#311B40] text-base truncate block"
                        >
                          {p.name}
                        </Link>
                        <a
                          href={`tel:${p.contact_no}`}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#AA60C8] mt-0.5"
                        >
                          <Phone className="w-3 h-3" />
                          {p.contact_no}
                        </a>
                      </div>
                    </div>

                    {visitCount > 0 && (
                      <span className="shrink-0 text-[10.5px] font-semibold text-[#311B40] bg-[#FCF9FC] border border-[#311B40]/10 rounded-full px-2.5 py-0.5">
                        {visitCount} visit{visitCount === 1 ? '' : 's'}
                      </span>
                    )}
                  </div>

                  {(p.age || p.sex || p.appointment_date || p.occupation) && (
                    <div className="flex flex-wrap items-center gap-2 text-xs text-gray-600">
                      {(p.age || p.sex) && (
                        <span className="bg-[#FCF9FC] border border-[#311B40]/8 rounded-lg px-2.5 py-1">
                          {p.age ? `${p.age} yrs` : ''}
                          {p.age && p.sex ? ' · ' : ''}
                          {p.sex || ''}
                        </span>
                      )}
                      {p.appointment_date && (
                        <span className="inline-flex items-center gap-1 bg-[#FCF9FC] border border-[#311B40]/8 rounded-lg px-2.5 py-1">
                          <Calendar className="w-3 h-3 text-[#AA60C8]" />
                          {p.appointment_date}
                        </span>
                      )}
                      {p.occupation && (
                        <span className="bg-[#FCF9FC] border border-[#311B40]/8 rounded-lg px-2.5 py-1">
                          {p.occupation}
                        </span>
                      )}
                    </div>
                  )}

                  <div className="flex items-center gap-2 pt-2 border-t border-[#EABDE6]/35">
                    <Link
                      href={`/admin/patients/${p.id}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#311B40] text-white text-xs font-semibold py-2.5 rounded-xl"
                    >
                      View Record <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <a
                      href={`tel:${p.contact_no}`}
                      aria-label={`Call ${p.name}`}
                      className="w-10 h-10 inline-flex items-center justify-center rounded-xl bg-[#FFDFEF]/40 text-[#AA60C8] border border-[#EABDE6]/60"
                    >
                      <Phone className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setDeleteError('');
                        setPatientToDelete(p);
                      }}
                      aria-label={`Delete ${p.name}`}
                      className="w-10 h-10 inline-flex items-center justify-center rounded-xl bg-red-50/70 text-red-500 border border-red-100"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop Table Layout */}
          <div className="hidden md:block bg-white rounded-3xl shadow-sm border border-[#311B40]/8 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#FCF9FC] border-b border-[#311B40]/8 text-[11px] font-semibold uppercase tracking-wider text-[#311B40]/60">
                  <tr>
                    <th className="py-4 px-6">Patient Name</th>
                    <th className="py-4 px-6">Contact Number</th>
                    <th className="py-4 px-6">Demographics</th>
                    <th className="py-4 px-6">Last / Appt Date</th>
                    <th className="py-4 px-6 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EABDE6]/35">
                  {filtered.map((p) => {
                    const visitCount = p.visits?.[0]?.count ?? 0;
                    return (
                      <tr key={p.id} className="hover:bg-[#FCF9FC] transition-colors">
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#311B40] to-[#AA60C8] text-white font-semibold flex items-center justify-center text-sm shrink-0">
                              {p.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <Link
                                href={`/admin/patients/${p.id}`}
                                className="font-semibold text-[#311B40] hover:text-[#AA60C8] transition-colors"
                              >
                                {p.name}
                              </Link>
                              {visitCount > 0 && (
                                <span className="ml-2 inline-block text-[11px] font-medium text-[#311B40] bg-[#FCF9FC] border border-[#311B40]/10 rounded-full px-2 py-0.5">
                                  {visitCount} visit{visitCount === 1 ? '' : 's'}
                                </span>
                              )}
                              {p.occupation && (
                                <p className="text-xs text-gray-400 mt-0.5">{p.occupation}</p>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-gray-600 font-medium">
                          <a href={`tel:${p.contact_no}`} className="inline-flex items-center gap-2 hover:text-[#AA60C8]">
                            <Phone className="w-3.5 h-3.5 text-gray-400" />
                            <span>{p.contact_no}</span>
                          </a>
                        </td>
                        <td className="py-4 px-6 text-gray-600">
                          {p.age || p.sex ? (
                            <span>
                              {p.age ? `${p.age} yrs` : ''} {p.sex ? `· ${p.sex}` : ''}
                            </span>
                          ) : (
                            <span className="text-gray-400">—</span>
                          )}
                        </td>
                        <td className="py-4 px-6 text-gray-600">
                          {p.appointment_date ? (
                            <div className="flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5 text-[#AA60C8]" />
                              <span>{p.appointment_date}</span>
                            </div>
                          ) : (
                            <span className="text-gray-400">—</span>
                          )}
                        </td>
                        <td className="py-4 px-6 text-right">
                          <div className="inline-flex items-center justify-end gap-3">
                            <Link
                              href={`/admin/patients/${p.id}`}
                              className="inline-flex items-center gap-1 text-sm font-semibold text-[#AA60C8] hover:text-[#944CB3]"
                            >
                              View Record <ArrowRight className="w-4 h-4" />
                            </Link>
                            <button
                              type="button"
                              onClick={() => {
                                setDeleteError('');
                                setPatientToDelete(p);
                              }}
                              aria-label={`Delete ${p.name}`}
                              title="Delete patient"
                              className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      <AddPatientModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={() => {
          fetchPatients();
        }}
      />

      {/* Delete Confirmation Modal */}
      {patientToDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#311B40]/40 p-4"
          onClick={() => !deleting && setPatientToDelete(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6 relative space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => !deleting && setPatientToDelete(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-lg font-bold text-[#311B40]">Delete Patient?</h2>
                <p className="text-xs text-gray-500">This action cannot be undone.</p>
              </div>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed">
              Are you sure you want to delete{' '}
              <span className="font-semibold text-[#311B40]">{patientToDelete.name}</span>
              {(patientToDelete.visits?.[0]?.count ?? 0) > 0
                ? ` and their ${patientToDelete.visits[0].count} visit record(s)`
                : ''}
              ? Linked appointment requests will be kept but unlinked.
            </p>

            {deleteError && (
              <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg p-2.5">
                {deleteError}
              </p>
            )}

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setPatientToDelete(null)}
                className="px-4 py-2 rounded-full text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="px-5 py-2 rounded-full text-sm font-medium text-white bg-red-600 hover:bg-red-700 transition-colors disabled:opacity-60"
              >
                {deleting ? 'Deleting…' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function PatientsPage() {
  return (
    <Suspense fallback={<p className="text-center py-20 text-gray-500">Loading directory...</p>}>
      <PatientsListContent />
    </Suspense>
  );
}
