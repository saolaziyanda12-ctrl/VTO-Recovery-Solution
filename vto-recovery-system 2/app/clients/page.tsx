'use client';

import React, { useState } from 'react';
import { Search, SlidersHorizontal, Download, Eye } from 'lucide-react';

interface Client {
  id: string;
  name: string;
  idNumber: string;
  phone: string;
  email: string;
  accounts: number;
  balance: string;
  status: 'In Arrangement' | 'Active' | 'Legal';
}

export default function ClientsPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const clients: Client[] = [
    { id: 'C-1000', name: 'Bongani Ndlovu', idNumber: '8000000000000', phone: '+27 81 100 2000', email: 'bongani.ndlovu@mail.co.za', accounts: 1, balance: 'R 12 000', status: 'In Arrangement' },
    { id: 'C-1001', name: 'Ayanda Khumalo', idNumber: '8000000137913', phone: '+27 82 101 2007', email: 'ayanda.khumalo@mail.co.za', accounts: 2, balance: 'R 15 287', status: 'Active' },
    { id: 'C-1002', name: 'Precious Zulu', idNumber: '8000000275826', phone: '+27 83 102 2014', email: 'precious.zulu@mail.co.za', accounts: 3, balance: 'R 18 574', status: 'Active' },
    { id: 'C-1003', name: 'Sizwe Mahlangu', idNumber: '8000000413739', phone: '+27 84 103 2021', email: 'sizwe.mahlangu@mail.co.za', accounts: 1, balance: 'R 21 861', status: 'Active' },
    { id: 'C-1004', name: 'Mandisa Sithole', idNumber: '8000000551652', phone: '+27 81 104 2028', email: 'mandisa.sithole@mail.co.za', accounts: 2, balance: 'R 25 148', status: 'Active' },
    { id: 'C-1005', name: 'Thabo Ngcobo', idNumber: '8000000689565', phone: '+27 82 105 2035', email: 'thabo.ngcobo@mail.co.za', accounts: 3, balance: 'R 28 435', status: 'In Arrangement' },
    { id: 'C-1006', name: 'Zanele Motaung', idNumber: '8000000827478', phone: '+27 83 106 2042', email: 'zanele.motaung@mail.co.za', accounts: 1, balance: 'R 31 722', status: 'Active' },
    { id: 'C-1007', name: 'Vusi Radebe', idNumber: '8000000965391', phone: '+27 84 107 2049', email: 'vusi.radebe@mail.co.za', accounts: 2, balance: 'R 35 009', status: 'Legal' },
    { id: 'C-1008', name: 'Nomsa Mthembu', idNumber: '8000001103304', phone: '+27 81 108 2056', email: 'nomsa.mthembu@mail.co.za', accounts: 3, balance: 'R 38 296', status: 'Active' },
  ];

  // Utility to style status badges dynamically
  const getStatusBadge = (status: Client['status']) => {
    switch (status) {
      case 'In Arrangement':
        return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'Active':
        return 'bg-sky-50 text-sky-600 border-sky-100';
      case 'Legal':
        return 'bg-rose-50 text-rose-600 border-rose-100';
      default:
        return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  return (
    <div className="p-8 max-w-[1400px] mx-auto space-y-6 bg-slate-50 min-h-screen">
      {/* Top Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Clients</h1>
          <p className="text-sm text-slate-500 mt-1">
            Directory of debtors with account, contact and balance information.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 font-medium px-3.5 py-2 rounded-lg text-sm border border-slate-200 transition-colors shadow-sm">
            <SlidersHorizontal className="w-4 h-4 text-slate-500" />
            <span>Filters</span>
          </button>
          <button className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#13335c] text-white font-medium px-3.5 py-2 rounded-lg text-sm transition-colors shadow-sm">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Main Container Card */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Table Search Header */}
        <div className="p-4 border-b border-slate-100">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, ID, phone or email..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50/50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400/20 focus:border-slate-400 transition-all placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Clients Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs text-slate-400 bg-white font-medium">
                <th className="py-3.5 px-6">Client</th>
                <th className="py-3.5 px-6">ID Number</th>
                <th className="py-3.5 px-6">Phone</th>
                <th className="py-3.5 px-6">Email</th>
                <th className="py-3.5 px-6 text-center">Accounts</th>
                <th className="py-3.5 px-6 text-right">Balance</th>
                <th className="py-3.5 px-6">Status</th>
                <th className="py-3.5 px-6 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
              {clients.map((client) => (
                <tr key={client.id} className="hover:bg-slate-50/80 transition-colors">
                  {/* Client Name & Reference ID */}
                  <td className="py-4 px-6">
                    <div className="font-bold text-slate-900">{client.name}</div>
                    <div className="text-xs text-slate-400 font-mono mt-0.5">{client.id}</div>
                  </td>

                  {/* ID Number */}
                  <td className="py-4 px-6 font-mono text-xs text-slate-600">{client.idNumber}</td>

                  {/* Phone */}
                  <td className="py-4 px-6 text-slate-600">{client.phone}</td>

                  {/* Email */}
                  <td className="py-4 px-6 text-slate-600">{client.email}</td>

                  {/* Accounts Count */}
                  <td className="py-4 px-6 text-center font-semibold text-slate-700">{client.accounts}</td>

                  {/* Balance */}
                  <td className="py-4 px-6 text-right font-bold text-slate-900">{client.balance}</td>

                  {/* Status Badge */}
                  <td className="py-4 px-6">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${getStatusBadge(
                        client.status
                      )}`}
                    >
                      {client.status}
                    </span>
                  </td>

                  {/* View Action */}
                  <td className="py-4 px-6 text-right">
                    <button
                      title="View client"
                      className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition-colors inline-flex items-center justify-center"
                    >
                      <Eye className="w-4 h-4" />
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