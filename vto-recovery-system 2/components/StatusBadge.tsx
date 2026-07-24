'use client';

export default function StatusBadge({ status }: { status: string }) {
  const getStyle = (status: string) => {
    switch (status) {
      case 'PTP Active':
        return 'bg-teal-100 text-teal-700';
      case 'Pending POP':
        return 'bg-amber-100 text-amber-700';
      case 'Handed Over':
        return 'bg-rose-100 text-rose-700';
      default:
        return 'bg-slate-100 text-slate-600';
    }
  };

  return (
    <span className={`px-2 py-0.5 rounded text-[11px] font-semibold ${getStyle(status)}`}>
      {status}
    </span>
  );
}