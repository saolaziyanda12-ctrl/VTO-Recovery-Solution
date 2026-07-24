'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Bell, User } from 'lucide-react';

export default function Header() {
  const pathname = usePathname();

  if (pathname === '/login') return null;

  return (
    <header className="h-16 bg-white border-b border-slate-200/80 px-8 flex items-center justify-between shrink-0">
      {/* Global Search */}
      <div className="w-80 flex items-center bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs">
        <Search className="w-4 h-4 text-slate-400 mr-2" />
        <input 
          type="text" 
          placeholder="Global search (Account, Client ID, Phone)..." 
          className="bg-transparent w-full focus:outline-none text-slate-700" 
        />
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4">
        <Link href="/notifications" className="relative p-2 text-slate-500 hover:text-slate-800 rounded-lg hover:bg-slate-100">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-orange-500 rounded-full" />
        </Link>

        <div className="h-6 w-[1px] bg-slate-200" />

        {/* User Badge */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-slate-800 text-white rounded-full flex items-center justify-center font-bold text-xs">
            TM
          </div>
          <div className="text-left text-xs">
            <p className="font-bold text-slate-800">Thandiwe Mokoena</p>
            <p className="text-[10px] text-slate-400">Senior Collector</p>
          </div>
        </div>
      </div>
    </header>
  );
}