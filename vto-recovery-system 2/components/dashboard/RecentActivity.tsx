'use client';

import { Clock, Calendar } from 'lucide-react';

export default function RecentActivity() {
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm space-y-4">
      <h2 className="font-bold text-slate-800 text-sm">Today's Scheduled Tasks</h2>
      <div className="space-y-3 text-xs">
        <div className="p-3 bg-amber-50 border border-amber-200/80 rounded-lg flex items-start gap-3">
          <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-amber-900">Bongani Ndlovu</p>
            <p className="text-[11px] text-amber-700">Follow-up promised payment of R500</p>
            <span className="text-[10px] font-semibold text-amber-500 mt-1 block">Due at 14:00</span>
          </div>
        </div>

        <div className="p-3 bg-sky-50 border border-sky-200/80 rounded-lg flex items-start gap-3">
          <Calendar className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-sky-900">Ayanda Khumalo</p>
            <p className="text-[11px] text-sky-700">Confirm debit order arrangement</p>
            <span className="text-[10px] font-semibold text-sky-500 mt-1 block">Scheduled for 16:30</span>
          </div>
        </div>
      </div>
    </div>
  );
}