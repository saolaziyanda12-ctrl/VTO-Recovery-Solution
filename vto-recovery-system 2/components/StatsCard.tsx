'use client';

import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string;
  change?: string;
  sub?: string;
  positive?: boolean;
  icon: LucideIcon;
}

export default function StatCard({ label, value, change, sub, positive, icon: Icon }: StatCardProps) {
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm flex justify-between items-start">
      <div className="space-y-1">
        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{label}</p>
        <p className="text-2xl font-extrabold text-slate-800">{value}</p>
        {change && (
          <p className={`text-[11px] font-semibold ${positive ? 'text-emerald-600' : 'text-rose-600'}`}>
            {change}
          </p>
        )}
        {sub && <p className="text-[11px] font-medium text-slate-400">{sub}</p>}
      </div>
      <div className="p-2.5 bg-slate-50 text-slate-600 rounded-lg border border-slate-100">
        <Icon className="w-5 h-5 text-slate-700" />
      </div>
    </div>
  );
}