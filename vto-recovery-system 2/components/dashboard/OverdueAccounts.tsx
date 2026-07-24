'use client';

import StatusBadge from '@/components/StatusBadge';
import { mockAccounts } from '@/lib/mockData';
import { formatZAR } from '@/lib/utils';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

export default function OverdueAccounts() {
  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm overflow-hidden">
      <div className="p-4 border-b border-slate-200 flex justify-between items-center">
        <h2 className="font-bold text-slate-800 text-sm">Assigned Overdue Accounts</h2>
        <Link href="/assigned" className="text-xs font-semibold text-orange-600 hover:underline flex items-center">
          View all <ArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
        </Link>
      </div>
      <table className="w-full text-left text-xs">
        <thead className="bg-slate-50 text-slate-400 font-bold border-b border-slate-200">
          <tr>
            <th className="p-3.5">Client</th>
            <th className="p-3.5">Balance</th>
            <th className="p-3.5">Days Overdue</th>
            <th className="p-3.5">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
          {mockAccounts.slice(0, 5).map((acc) => (
            <tr key={acc.id} className="hover:bg-slate-50/80">
              <td className="p-3.5">
                <div className="font-bold text-slate-800">{acc.clientName}</div>
                <div className="text-[10px] font-mono text-slate-400">{acc.id}</div>
              </td>
              <td className="p-3.5 font-bold text-slate-800">{formatZAR(acc.outstandingBalance)}</td>
              <td className="p-3.5 text-slate-600">{acc.daysOverdue} days</td>
              <td className="p-3.5"><StatusBadge status={acc.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}