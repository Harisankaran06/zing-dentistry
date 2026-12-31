'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  CalendarDays,
  Users,
  ClipboardList,
  UserPlus,
  Settings,
  Stethoscope,
  LogOut,
} from 'lucide-react';
import { supabase } from '@/lib/supabaseClient';

// Brand tokens — keep in sync with tailwind.config.js
// cream:  #FCF9FC
// plum:   #311B40
// pink:   #AA60C8

const NAV_ITEMS = [
  { href: '/admin', label: 'Calendar', icon: CalendarDays, exact: true },
  { href: '/admin/patients', label: 'Patients', icon: Users },
  { href: '/admin/appointments', label: 'Appointments', icon: ClipboardList },
  { href: '/admin/patients/new', label: 'Add patient', icon: UserPlus },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
];

function isActive(pathname, item) {
  if (item.exact) return pathname === item.href;
  return pathname.startsWith(item.href);
}

const MOBILE_NAV_ITEMS = [
  { href: '/admin', label: 'Calendar', icon: CalendarDays, exact: true },
  { href: '/admin/patients', label: 'Patients', icon: Users },
  { href: '/admin/appointments', label: 'Appointments', icon: ClipboardList },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminSidebar({ onAddPatient }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/admin/login');
  };

  return (
    <>
      <aside className="hidden md:flex md:flex-col md:w-20 lg:w-56 shrink-0 bg-[#311B40] text-[#FCF9FC] min-h-screen sticky top-0">
      <div className="flex items-center gap-2 px-4 lg:px-5 h-16 border-b border-white/10">
        <Stethoscope className="w-6 h-6 text-[#AA60C8] shrink-0" strokeWidth={2} />
        <span className="hidden lg:block font-serif text-lg tracking-tight truncate">
          Dr. V&apos;s Zing
        </span>
      </div>

      <nav className="flex-1 py-4 px-2 lg:px-3 space-y-1">
        {NAV_ITEMS.map((item) => {
          const active = isActive(pathname, item);
          const Icon = item.icon;
          const isAddPatient = item.href === '/admin/patients/new';

          if (isAddPatient && onAddPatient) {
            return (
              <button
                key={item.href}
                type="button"
                onClick={onAddPatient}
                className={[
                  'w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors',
                  'justify-center lg:justify-start text-[#FCF9FC]/75 hover:bg-white/10 hover:text-[#FCF9FC]',
                ].join(' ')}
                title={item.label}
              >
                <Icon className="w-5 h-5 shrink-0 text-[#AA60C8]" strokeWidth={2} />
                <span className="hidden lg:block truncate">{item.label}</span>
              </button>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={[
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors',
                'justify-center lg:justify-start',
                active
                  ? 'bg-[#AA60C8] text-white font-medium'
                  : 'text-[#FCF9FC]/75 hover:bg-white/10 hover:text-[#FCF9FC]',
              ].join(' ')}
              title={item.label}
            >
              <Icon className="w-5 h-5 shrink-0" strokeWidth={1.75} />
              <span className="hidden lg:block truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="px-2 lg:px-3 py-3 border-t border-white/10">
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm
                     justify-center lg:justify-start text-[#FCF9FC]/75
                     hover:bg-white/10 hover:text-[#FCF9FC] transition-colors"
          title="Log out"
        >
          <LogOut className="w-5 h-5 shrink-0" strokeWidth={1.75} />
          <span className="hidden lg:block">Log out</span>
        </button>
      </div>

      <div className="hidden lg:block px-5 py-3 border-t border-white/10 text-xs text-[#FCF9FC]/60">
        Annanagar East, Chennai
      </div>
    </aside>

      {/* Mobile Floating Bottom Navigation Dock */}
      <nav
        aria-label="Admin navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pointer-events-none"
      >
        <div className="pointer-events-auto grid grid-cols-4 rounded-2xl bg-[#311B40]/95 backdrop-blur-lg text-[#FCF9FC] border border-white/15 shadow-[0_12px_32px_rgba(49,27,64,0.34)] px-1.5 py-2">
          {MOBILE_NAV_ITEMS.map((item) => {
            const active = isActive(pathname, item);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={[
                  'flex flex-col items-center justify-center gap-1 text-[10.5px] leading-tight font-medium transition-all duration-200 px-1 py-1 rounded-xl',
                  active ? 'text-white' : 'text-[#FCF9FC]/65 hover:text-white',
                ].join(' ')}
              >
                <span
                  className={[
                    'flex items-center justify-center w-10 h-7 rounded-full transition-all duration-200',
                    active ? 'bg-[#AA60C8] text-white shadow-sm shadow-[#AA60C8]/50' : '',
                  ].join(' ')}
                >
                  <Icon className="w-[18px] h-[18px]" strokeWidth={active ? 2.2 : 1.75} />
                </span>
                <span className={`truncate max-w-full ${active ? 'font-semibold' : ''}`}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}