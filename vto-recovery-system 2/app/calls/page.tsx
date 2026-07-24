'use client';

import PageHeader from '@/components/layout/PageHeader';
import { Phone, Calendar, Clock, DollarSign, Send } from 'lucide-react';
import { useState } from 'react';

export default function CallLoggingPage() {
  const [promiseToPay, setPromiseToPay] = useState(false);

  const recentCalls = [
    {
      id: '1',
      client: 'Bongani Ndlovu',
      status: 'In Progress',
      statusColor: 'bg-orange-100 text-orange-700',
      note: 'Debtor promised to pay by month end.',
      date: '2026-07-01 09:00',
      ptp: 'PTP R 1,500',
    },
    {
      id: '2',
      client: 'Ayanda Khumalo',
      status: 'In Progress',
      statusColor: 'bg-orange-100 text-orange-700',
      note: 'No answer, will retry tomorrow.',
      date: '2026-07-02 10:13',
    },
    {
      id: '3',
      client: 'Precious Zulu',
      status: 'In Progress',
      statusColor: 'bg-orange-100 text-orange-700',
      note: 'Requested settlement quote.',
      date: '2026-07-03 11:26',
    },
    {
      id: '4',
      client: 'Sizwe Mahlangu',
      status: 'Arrangement',
      statusColor: 'bg-emerald-100 text-emerald-700',
      note: 'Confirmed arrangement of R2,500/month.',
      date: '2026-07-04 12:39',
      ptp: 'PTP R 2,250',
    },
    {
      id: '5',
      client: 'Mandisa Sithole',
      status: 'Closed',
      statusColor: 'bg-slate-100 text-slate-600',
      note: 'Wrong number reported by contact.',
      date: '2026-07-05 13:52',
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <PageHeader 
        title="Call logging" 
        description="Log calls in real time — track outcomes, promises and follow-ups."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Call Logging Form (2 Cols Wide) */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200/80 p-6 shadow-sm space-y-6">
          {/* Client Info Header */}
          <div className="flex justify-between items-start border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-orange-100 text-orange-600 rounded-full">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-semibold text-slate-400">ACC-20240</span>
                <h3 className="text-lg font-bold text-slate-800">Bongani Ndlovu</h3>
                <p className="text-xs text-slate-500 font-mono">+27 81 100 2000</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] uppercase font-bold text-slate-400">Outstanding</p>
              <p className="text-lg font-extrabold text-slate-800">R 63,170</p>
              <span className="inline-block px-2 py-0.5 text-[10px] font-bold bg-sky-100 text-sky-700 rounded-full mt-1">
                New
              </span>
            </div>
          </div>

          {/* Form Fields */}
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Call date</label>
                <div className="relative">
                  <input 
                    type="date" 
                    defaultValue="2026-07-08"
                    className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:outline-none focus:border-slate-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Call time</label>
                <div className="relative">
                  <input 
                    type="time" 
                    defaultValue="10:30"
                    className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:outline-none focus:border-slate-400"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Outcome</label>
                <select className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:outline-none focus:border-slate-400 font-medium">
                  <option value="Ringing">Ringing</option>
                  <option value="Call Back">Call Back</option>
                  <option value="Left Message">Left Message</option>
                  <option value="Arrangement">Arrangement</option>
                  <option value="Close Off">Close Off</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Follow-up date</label>
                <input 
                  type="date" 
                  defaultValue="2026-07-15"
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:outline-none focus:border-slate-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Notes / Summary</label>
              <textarea 
                rows={3}
                placeholder="Enter call details, debtor commitments, or reason for non-payment..."
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:outline-none focus:border-slate-400"
              />
            </div>

            {/* Promise to Pay Toggle */}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={promiseToPay}
                  onChange={(e) => setPromiseToPay(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-orange-500 relative"></div>
                <div>
                  <p className="text-xs font-bold text-slate-800">Promise to pay</p>
                  <p className="text-[10px] text-slate-400">Record a promised payment</p>
                </div>
              </label>

              {promiseToPay && (
                <div className="w-1/2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">Promised amount (ZAR)</label>
                  <input 
                    type="number" 
                    placeholder="0.00"
                    className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2 focus:outline-none focus:border-slate-400"
                  />
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <button type="button" className="px-4 py-2 text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg">
                Cancel
              </button>
              <button type="submit" className="px-5 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg flex items-center gap-1.5">
                <Send className="w-3.5 h-3.5" /> Save call log
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Recent Calls Feed (1 Col Wide) */}
        <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Clock className="w-4 h-4 text-slate-400" />
            <h3 className="text-xs font-bold text-slate-800">Recent calls</h3>
          </div>

          <div className="space-y-3">
            {recentCalls.map((call) => (
              <div key={call.id} className="p-3 bg-slate-50/70 border border-slate-200/60 rounded-xl space-y-2">
                <div className="flex justify-between items-center">
                  <p className="text-xs font-bold text-slate-800">{call.client}</p>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${call.statusColor}`}>
                    {call.status}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 leading-snug">{call.note}</p>
                <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 pt-1">
                  <span>{call.date}</span>
                  {call.ptp && <span className="font-bold text-orange-600">{call.ptp}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}