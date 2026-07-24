'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  FolderKanban, 
  PhoneCall, 
  FileCheck, 
  CalendarClock, 
  Users, 
  UserCheck, 
  BarChart3, 
  Bell, 
  ShieldCheck, 
  LogOut 
} from 'lucide-react';

const navItems = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Assigned Accounts', href: '/assigned', icon: FolderKanban },
  { label: 'Call Log', href: '/calls', icon: PhoneCall },
  { label: 'Arrangements', href: '/arrangements', icon: FileCheck },
  { label: 'Follow-ups', href: '/followups', icon: CalendarClock },
  { label: 'Clients', href: '/clients', icon: Users },
  { label: 'Employees', href: '/employees', icon: UserCheck },
  { label: 'Reports', href: '/reports', icon: BarChart3 },
  { label: 'Notifications', href: '/notifications', icon: Bell },
];

export default function Sidebar() {
  const pathname = usePathname();

  // Hide sidebar on login page
  if (pathname === '/login') return null;

  return (
    <aside className="w-64 bg-[#0F2942] text-slate-300 flex flex-col justify-between shrink-0 min-h-screen">
      <div>
        {/* Brand Header */}
        <div className="p-6 border-b border-slate-800/80 flex items-center gap-3">
          <div className="p-2 bg-orange-500/10 text-orange-500 rounded-lg">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-extrabold text-slate-100 text-sm tracking-wider">VTO RECOVERY</h1>
            <p className="text-[10px] text-slate-400 font-medium">SOLUTIONS PLATFORM</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="p-4 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-colors ${
                  isActive 
                    ? 'bg-orange-500 text-white shadow-md' 
                    : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Logout Footer */}
      <div className="p-4 border-t border-slate-800/80">
        <Link
          href="/login"
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </Link>
      </div>
    </aside>
  );
}