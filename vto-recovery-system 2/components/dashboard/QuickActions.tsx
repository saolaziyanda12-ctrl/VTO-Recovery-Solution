'use client';

import { Plus, PhoneCall, FileText, UserPlus } from 'lucide-react';
import Link from 'next/link';

export default function QuickActions() {
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm space-y-3">
      <h3 className="font-bold text-slate-800 text-sm">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-2 text-xs">
        <Link
          href="/calls"
          className="p-3 bg-slate-50 hover:bg-slate-100 rounded-lg font-semibold text-slate-700 flex items-center gap-2 border border-slate-200/60"
        >
          <PhoneCall className="w-4 h-4 text-orange-500" /> Log Call
        </Link>
        <Link
          href="/arrangements"
          className="p-3 bg-slate-50 hover:bg-slate-100 rounded-lg font-semibold text-slate-700 flex items-center gap-2 border border-slate-200/60"
        >
          <Plus className="w-4 h-4 text-teal-500" /> Create PTP
        </Link>
        <Link
          href="/clients"
          className="p-3 bg-slate-50 hover:bg-slate-100 rounded-lg font-semibold text-slate-700 flex items-center gap-2 border border-slate-200/60"
        >
          <UserPlus className="w-4 h-4 text-indigo-500" /> Add Client
        </Link>
        <Link
          href="/reports"
          className="p-3 bg-slate-50 hover:bg-slate-100 rounded-lg font-semibold text-slate-700 flex items-center gap-2 border border-slate-200/60"
        >
          <FileText className="w-4 h-4 text-amber-500" /> Export Report
        </Link>
      </div>
    </div>
  );
}