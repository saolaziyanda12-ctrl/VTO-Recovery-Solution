// lib/mockData.ts

export const mockNotifications = [
  { id: '1', type: 'warning', title: '5 follow-ups due today', description: 'Review your schedule for today', timeAgo: 'Today' },
  { id: '2', type: 'success', title: 'Proof of payment uploaded', description: 'PA-509 by Karabo Nkosi', timeAgo: '34 min ago' },
  { id: '3', type: 'info', title: '24 new accounts imported', description: 'Batch batch-07-08 ready to assign', timeAgo: '1 hr ago' },
  { id: '4', type: 'danger', title: 'Missed follow-up', description: 'ACC-20244 was not contacted yesterday', timeAgo: '1 day ago' },
];

export const mockAccounts = [
  {
    id: 'ACC-20241',
    clientName: 'Bongani Ndlovu',
    phone: '+27 82 123 4567',
    outstandingBalance: 15400,
    daysOverdue: 94,
    priority: 'High',
    status: 'PTP Active',
  },
  {
    id: 'ACC-20242',
    clientName: 'Karabo Nkosi',
    phone: '+27 71 987 6543',
    outstandingBalance: 8200,
    daysOverdue: 45,
    priority: 'Medium',
    status: 'Pending POP',
  },
  {
    id: 'ACC-20243',
    clientName: 'Sipho Zuma',
    phone: '+27 83 456 7890',
    outstandingBalance: 24500,
    daysOverdue: 128,
    priority: 'High',
    status: 'Handed Over',
  },
  {
    id: 'ACC-20244',
    clientName: 'Marietjie van Zyl',
    phone: '+27 76 321 0987',
    outstandingBalance: 4100,
    daysOverdue: 30,
    priority: 'Low',
    status: 'Contacted',
  },
  {
    id: 'ACC-20245',
    clientName: 'Ayanda Khumalo',
    phone: '+27 84 654 0987',
    outstandingBalance: 11800,
    daysOverdue: 62,
    priority: 'Medium',
    status: 'Promise Broken',
  },
];

export const mockArrangements = [
  {
    id: 'PA-501',
    accountId: 'ACC-20241',
    clientName: 'Bongani Ndlovu',
    amount: 1500,
    frequency: 'Monthly',
    nextPaymentDate: '2026-08-01',
    paidToDate: 3000,
    proofUploaded: true,
    status: 'Active',
  },
  {
    id: 'PA-502',
    accountId: 'ACC-20242',
    clientName: 'Karabo Nkosi',
    amount: 800,
    frequency: 'Bi-Weekly',
    nextPaymentDate: '2026-07-28',
    paidToDate: 1600,
    proofUploaded: false,
    status: 'Pending Verification',
  },
];