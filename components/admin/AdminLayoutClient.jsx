'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import AdminSidebar from '@/components/admin/AdminSidebar.jsx';
import AdminTopBar from '@/components/admin/AdminTopBar.jsx';
import AddPatientModal from '@/components/admin/AddPatientModal.jsx';

export default function AdminLayoutClient({ children }) {
  const [addPatientOpen, setAddPatientOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // Ignore registration errors in unsupported/dev contexts.
      });
    }
  }, []);

  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  const handleSearch = (query) => {
    if (query.trim()) {
      router.push(`/admin/patients?query=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#FBF7F5]">
      <AdminSidebar onAddPatient={() => setAddPatientOpen(true)} />

      <div className="flex-1 flex flex-col min-w-0">
        <AdminTopBar
          onAddPatient={() => setAddPatientOpen(true)}
          onSearch={handleSearch}
        />

        <main className="flex-1 p-4 pb-24 md:pb-6 lg:p-6">{children}</main>
      </div>

      <AddPatientModal
        isOpen={addPatientOpen}
        onClose={() => setAddPatientOpen(false)}
      />
    </div>
  );
}

