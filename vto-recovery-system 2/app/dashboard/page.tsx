'use client';

import PageHeader from '@/components/layout/PageHeader';
import DashboardStats from '@/components/dashboard/DashboardStats';
import CollectionPerformance from '@/components/dashboard/CollectionPerformance';
import OverdueAccounts from '@/components/dashboard/OverdueAccounts';
import QuickActions from '@/components/dashboard/QuickActions';
import RecentActivity from '@/components/dashboard/RecentActivity';
import { Plus, Download } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Dashboard" 
        description="Welcome back. Here is your portfolio performance overview."
      >
        <button className="px-3 py-1.5 text-xs font-semibold border border-slate-200 bg-white rounded-lg shadow-sm flex items-center gap-1.5 text-slate-700 hover:bg-slate-50">
          <Download className="w-3.5 h-3.5 text-slate-500" /> Export Summary
        </button>
        <button className="px-3 py-1.5 text-xs font-semibold bg-orange-500 hover:bg-orange-600 text-white rounded-lg shadow-sm flex items-center gap-1.5 transition-colors">
          <Plus className="w-3.5 h-3.5" /> Log Call
        </button>
      </PageHeader>

      {/* KPI Stats Banner */}
      <DashboardStats />

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2-Column Section */}
        <div className="lg:col-span-2 space-y-6">
          <OverdueAccounts />
          <CollectionPerformance />
        </div>

        {/* Right Sidebar Section */}
        <div className="space-y-6">
          <QuickActions />
          <RecentActivity />
        </div>
      </div>
    </div>
  );
}