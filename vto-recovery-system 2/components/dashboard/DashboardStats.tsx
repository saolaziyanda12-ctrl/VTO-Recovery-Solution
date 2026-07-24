'use client';

import StatCard from '@/components/StatsCard';
import { formatZAR } from '@/lib/utils';
import { Wallet, FileCheck, PhoneCall, AlertCircle } from 'lucide-react';

export default function DashboardStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="Total Assigned Portfolio"
        value={formatZAR(264038)}
        change="+12.4% vs last month"
        positive={true}
        icon={Wallet}
      />
      <StatCard
        label="Collected (MTD)"
        value={formatZAR(128500)}
        change="+8.1%"
        positive={true}
        icon={FileCheck}
      />
      <StatCard
        label="Calls Logged Today"
        value="42"
        sub="Target: 60 / day"
        icon={PhoneCall}
      />
      <StatCard
        label="High Risk Overdue"
        value="18 Accounts"
        change="3 critical follow-ups"
        positive={false}
        icon={AlertCircle}
      />
    </div>
  );
}