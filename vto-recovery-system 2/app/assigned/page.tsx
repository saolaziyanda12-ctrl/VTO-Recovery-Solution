'use client';

import PageHeader from '@/components/layout/PageHeader';
import StatusBadge from '@/components/StatusBadge';
import { mockAccounts } from '@/lib/mockData';
import { formatZAR } from '@/lib/utils';
import { Search, Filter, Phone } from 'lucide-react';

export default function AssignedAccountsPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Assigned Accounts" 
        description="Manage and review all active debt collection portfolios assigned to you."
      />

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input 
            type="text" 
            placeholder="Search by client name, ID, or account number..." 
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-slate-400"
          />
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg flex items-center gap-1.5 hover:bg-slate-100">
            <Filter className="w-3.5 h-3.5 text-slate-500" /> Filter Status
          </button>
        </div>
      </div>

      {/* Accounts Table */}
      <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 text-slate-400 font-bold border-b border-slate-200">
            <tr>
              <th className="p-3.5">Account / Client</th>
              <th className="p-3.5">Contact Number</th>
              <th className="p-3.5">Outstanding Balance</th>
              <th className="p-3.5">Days Overdue</th>
              <th className="p-3.5">Status</th>
              <th className="p-3.5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
            {mockAccounts.map((acc) => (
              <tr key={acc.id} className="hover:bg-slate-50/80">
                <td className="p-3.5">
                  <div className="font-bold text-slate-800">{acc.clientName}</div>
                  <div className="text-[10px] font-mono text-slate-400">{acc.id}</div>
                </td>
                <td className="p-3.5 font-mono text-slate-600">{acc.phone}</td>
                <td className="p-3.5 font-bold text-slate-800">{formatZAR(acc.outstandingBalance)}</td>
                <td className="p-3.5 text-slate-600">{acc.daysOverdue} days</td>
                <td className="p-3.5"><StatusBadge status={acc.status} /></td>
                <td className="p-3.5 text-right">
                  <a href="/calls" className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold bg-orange-50 text-orange-600 hover:bg-orange-100 rounded-md transition-colors">
                    <Phone className="w-3 h-3" /> Call
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}