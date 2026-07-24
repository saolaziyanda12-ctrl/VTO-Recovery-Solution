'use client';

import React, { useState } from 'react';
import { Plus, Upload, Check } from 'lucide-react';

interface Arrangement {
  id: string;
  client: string;
  account: string;
  amount: string;
  frequency: string;
  nextPayment: string;
  paidToDate: string;
  proofUploaded: boolean;
  status: 'Active' | 'Completed' | 'Cancelled';
}

export default function ArrangementsPage() {
  const [activeTab, setActiveTab] = useState<'Active' | 'Completed' | 'Cancelled'>('Active');

  const arrangements: Arrangement[] = [
    { id: 'PA-500', client: 'Bongani Ndlovu', account: 'ACC-20240', amount: 'R 500', frequency: 'Weekly', nextPayment: '2026-07-10', paidToDate: 'R 0', proofUploaded: true, status: 'Active' },
    { id: 'PA-501', client: 'Ayanda Khumalo', account: 'ACC-20241', amount: 'R 675', frequency: 'Bi-weekly', nextPayment: '2026-07-11', paidToDate: 'R 750', proofUploaded: false, status: 'Active' },
    { id: 'PA-502', client: 'Precious Zulu', account: 'ACC-20242', amount: 'R 850', frequency: 'Monthly', nextPayment: '2026-07-12', paidToDate: 'R 1 500', proofUploaded: false, status: 'Active' },
    { id: 'PA-505', client: 'Thabo Ngcobo', account: 'ACC-20245', amount: 'R 1 375', frequency: 'Monthly', nextPayment: '2026-07-15', paidToDate: 'R 750', proofUploaded: false, status: 'Active' },
    { id: 'PA-506', client: 'Zanele Motaung', account: 'ACC-20246', amount: 'R 1 550', frequency: 'Weekly', nextPayment: '2026-07-16', paidToDate: 'R 1 500', proofUploaded: true, status: 'Active' },
    { id: 'PA-507', client: 'Vusi Radebe', account: 'ACC-20247', amount: 'R 1 725', frequency: 'Bi-weekly', nextPayment: '2026-07-17', paidToDate: 'R 2 250', proofUploaded: false, status: 'Active' },
    { id: 'PA-510', client: 'Andile Cele', account: 'ACC-20250', amount: 'R 2 250', frequency: 'Bi-weekly', nextPayment: '2026-07-20', paidToDate: 'R 1 500', proofUploaded: false, status: 'Active' },
    { id: 'PA-511', client: 'Refilwe Botha', account: 'ACC-20251', amount: 'R 2 425', frequency: 'Monthly', nextPayment: '2026-07-21', paidToDate: 'R 2 250', proofUploaded: false, status: 'Active' },
    { id: 'PA-512', client: 'Bongani Ndlovu', account: 'ACC-20252', amount: 'R 2 600', frequency: 'Weekly', nextPayment: '2026-07-22', paidToDate: 'R 0', proofUploaded: true, status: 'Active' },
  ];

  // Counts for tabs
  const activeCount = arrangements.filter((a) => a.status === 'Active').length;
  const completedCount = 3;
  const cancelledCount = 2;

  return (
    <div className="p-8 max-w-[1400px] mx-auto space-y-6 bg-slate-50 min-h-screen">
      {/* Top Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Payment arrangements</h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage active, completed and cancelled payment plans.
          </p>
        </div>
        <button className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-medium px-4 py-2.5 rounded-lg text-sm transition-colors shadow-sm">
          <Plus className="w-4 h-4" />
          <span>New arrangement</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="inline-flex p-1 bg-slate-200/60 rounded-xl text-sm font-medium text-slate-600">
        <button
          onClick={() => setActiveTab('Active')}
          className={`px-4 py-1.5 rounded-lg transition-all ${
            activeTab === 'Active' ? 'bg-white text-slate-900 shadow-sm font-semibold' : 'hover:text-slate-900'
          }`}
        >
          Active <span className="text-slate-400 font-normal">({activeCount})</span>
        </button>
        <button
          onClick={() => setActiveTab('Completed')}
          className={`px-4 py-1.5 rounded-lg transition-all ${
            activeTab === 'Completed' ? 'bg-white text-slate-900 shadow-sm font-semibold' : 'hover:text-slate-900'
          }`}
        >
          Completed <span className="text-slate-400 font-normal">({completedCount})</span>
        </button>
        <button
          onClick={() => setActiveTab('Cancelled')}
          className={`px-4 py-1.5 rounded-lg transition-all ${
            activeTab === 'Cancelled' ? 'bg-white text-slate-900 shadow-sm font-semibold' : 'hover:text-slate-900'
          }`}
        >
          Cancelled <span className="text-slate-400 font-normal">({cancelledCount})</span>
        </button>
      </div>

      {/* Arrangements Data Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500 bg-slate-50/50 font-medium">
                <th className="py-3.5 px-6">ID</th>
                <th className="py-3.5 px-6">Client / Account</th>
                <th className="py-3.5 px-6 text-right">Amount</th>
                <th className="py-3.5 px-6">Frequency</th>
                <th className="py-3.5 px-6">Next payment</th>
                <th className="py-3.5 px-6 text-right">Paid to date</th>
                <th className="py-3.5 px-6">Proof</th>
                <th className="py-3.5 px-6 text-center">Status</th>
                <th className="py-3.5 px-6 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
              {arrangements.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                  {/* ID */}
                  <td className="py-4 px-6 text-xs text-slate-500 font-mono">{item.id}</td>

                  {/* Client & Account */}
                  <td className="py-4 px-6">
                    <div className="font-semibold text-slate-900">{item.client}</div>
                    <div className="text-xs text-slate-400 font-mono mt-0.5">{item.account}</div>
                  </td>

                  {/* Amount */}
                  <td className="py-4 px-6 text-right font-bold text-slate-900">{item.amount}</td>

                  {/* Frequency */}
                  <td className="py-4 px-6 text-slate-600">{item.frequency}</td>

                  {/* Next Payment Date */}
                  <td className="py-4 px-6 font-mono text-xs text-slate-600">{item.nextPayment}</td>

                  {/* Paid to Date */}
                  <td className="py-4 px-6 text-right font-semibold text-slate-900">{item.paidToDate}</td>

                  {/* Proof Column */}
                  <td className="py-4 px-6">
                    {item.proofUploaded ? (
                      <div className="inline-flex items-center gap-1.5 text-xs text-emerald-600 font-medium">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Uploaded</span>
                      </div>
                    ) : (
                      <button className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-900 font-medium transition-colors">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload</span>
                      </button>
                    )}
                  </td>

                  {/* Status Pill */}
                  <td className="py-4 px-6 text-center">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-50 text-sky-600 border border-sky-100">
                      {item.status}
                    </span>
                  </td>

                  {/* View Action */}
                  <td className="py-4 px-6 text-right">
                    <button className="text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors">
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}