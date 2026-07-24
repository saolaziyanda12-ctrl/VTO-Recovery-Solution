'use client';

import PageHeader from '@/components/layout/PageHeader';
import { Calendar, Phone, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function FollowUpsPage() {
  const followUps = [
    { id: '1', name: 'Bongani Ndlovu', acc: 'ACC-20241', time: '09:30 AM', reason: 'Verify POP deposit', priority: 'High' },
    { id: '2', name: 'Karabo Nkosi', acc: 'ACC-20242', time: '11:00 AM', reason: 'Discuss installment plan', priority: 'Medium' },
    { id: '3', name: 'Ayanda Khumalo', acc: 'ACC-20245', time: '02:15 PM', reason: 'Debit order authorization', priority: 'High' },
  ];

  return (
    <div className="space-y-6 max-w-4xl">
      <PageHeader 
        title="Scheduled Follow-ups" 
        description="Pending callbacks and automated debtor reminders for today."
      />

      <div className="space-y-3 text-xs">
        {followUps.map((item) => (
          <div key={item.id} className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-orange-50 text-orange-600 rounded-lg font-mono font-bold flex flex-col items-center justify-center min-w-[70px]">
                <Calendar className="w-4 h-4 mb-1" />
                <span className="text-[10px]">{item.time}</span>
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-sm">{item.name}</h4>
                <p className="text-slate-500 text-[11px] font-mono">{item.acc} • {item.reason}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${
                item.priority === 'High' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'
              }`}>
                {item.priority} Priority
              </span>
              <button className="px-3 py-1.5 bg-[#0F2942] text-white rounded-lg font-semibold flex items-center gap-1.5 hover:bg-[#1E3A5F]">
                <Phone className="w-3.5 h-3.5" /> Dial
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}