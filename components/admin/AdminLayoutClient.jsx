'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import AdminSidebar from '@/components/admin/AdminSidebar.jsx';
import AddPatientModal from '@/components/admin/AddPatientModal.jsx';

export default function AdminLayoutClient({ children }) {
  const [addPatientOpen, setAddPatientOpen] = useState(false);
  const pathname = usePathname();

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

  return (
    <div className="flex min-h-screen bg-[#FCF9FC] bg-[radial-gradient(ellipse_at_top,_rgba(214,154,222,0.22),_transparent_50%)]">
      <AdminSidebar onAddPatient={() => setAddPatientOpen(true)} />

      <div className="flex-1 flex flex-col min-w-0">
        <main className="flex-1 w-full px-4 pt-5 pb-32 sm:px-6 md:px-8 md:py-8">
          {children}
        </main>
      </div>

      <AddPatientModal
        isOpen={addPatientOpen}
        onClose={() => setAddPatientOpen(false)}
      />
    </div>
  );
}

