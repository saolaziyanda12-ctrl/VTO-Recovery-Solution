'use client';

import { formatZAR } from '@/lib/utils';
import { TrendingUp, Target } from 'lucide-react';

export default function CollectionPerformance() {
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-bold text-slate-800 text-sm">Monthly Target Performance</h3>
          <p className="text-xs text-slate-500">Recovery progress for current cycle</p>
        </div>
        <span className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
          <TrendingUp className="w-4 h-4" />
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-xs font-semibold">
          <span className="text-slate-600">Progress</span>
          <span className="text-slate-800">{formatZAR(128500)} / {formatZAR(180000)} (71%)</span>
        </div>
        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
          <div className="bg-emerald-500 h-full rounded-full transition-all" style={{ width: '71%' }} />
        </div>
      </div>

      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-1.5">
          <Target className="w-3.5 h-3.5 text-slate-400" />
          <span>Remaining: <strong className="text-slate-700">{formatZAR(51500)}</strong></span>
        </div>
        <span>8 days left</span>
      </div>
    </div>
  );
}