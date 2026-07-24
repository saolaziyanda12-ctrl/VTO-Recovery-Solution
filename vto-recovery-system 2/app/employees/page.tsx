'use client';

import PageHeader from '@/components/layout/PageHeader';
import { UserCheck, Shield, PhoneCall, Award } from 'lucide-react';

export default function EmployeesPage() {
  const employees = [
    { id: 'EMP-01', name: 'Thandiwe Mokoena', role: 'Senior Collector', accounts: 42, recovered: 'R 128,500', rate: '84%' },
    { id: 'EMP-02', name: 'Siphamandla Dlamini', role: 'Collections Agent', accounts: 38, recovered: 'R 94,200', rate: '76%' },
    { id: 'EMP-03', name: 'Nkosana Khumalo', role: 'Recovery Specialist', accounts: 31, recovered: 'R 78,000', rate: '71%' },
  ];

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Employee Directory & Performance" 
        description="Monitor collection agents, assigned workloads, and recovery statistics."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm flex items-center gap-3">
          <div className="p-2.5 bg-sky-50 text-sky-600 rounded-lg">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase">Active Agents</p>
            <p className="text-xl font-extrabold text-slate-800">12 Collectors</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm flex items-center gap-3">
          <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-lg">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase">Avg Recovery Rate</p>
            <p className="text-xl font-extrabold text-slate-800">77%</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm flex items-center gap-3">
          <div className="p-2.5 bg-amber-50 text-amber-600 rounded-lg">
            <PhoneCall className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase">Total Calls Today</p>
            <p className="text-xl font-extrabold text-slate-800">318 Calls</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 text-slate-400 font-bold border-b border-slate-200">
            <tr>
              <th className="p-3.5">Employee Name</th>
              <th className="p-3.5">Role</th>
              <th className="p-3.5">Active Accounts</th>
              <th className="p-3.5">Recovered (MTD)</th>
              <th className="p-3.5">Success Rate</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
            {employees.map((emp) => (
              <tr key={emp.id} className="hover:bg-slate-50/80">
                <td className="p-3.5 font-bold text-slate-800">{emp.name}</td>
                <td className="p-3.5 text-slate-500">{emp.role}</td>
                <td className="p-3.5 text-slate-700">{emp.accounts} accounts</td>
                <td className="p-3.5 font-bold text-slate-800">{emp.recovered}</td>
                <td className="p-3.5">
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 font-bold rounded text-[10px]">
                    {emp.rate}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}