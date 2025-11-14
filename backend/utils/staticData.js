const portalStats = {
  services: 35,
  employees: 75000,
  uptime: '99.9%',
  availability: '24x7'
};

const quickActions = [
  { title: 'Employee Login', description: 'Secure access to leave, attendance, and pay slips.', action: '/employee-login' },
  { title: 'Reports', description: 'Download compliance and workforce reports.', action: '/reports' },
  { title: 'Directory', description: 'Reach department cells and escalation contacts.', action: '/directory' },
  { title: 'Services', description: 'View all employee and department service guides.', action: '/services' },
  { title: 'Help Center', description: 'Browse FAQs, troubleshooting, and guides.', action: '/help' },
  { title: 'Contact & Support', description: 'Reach the help desk or raise a ticket.', action: '/contact' }
];

const announcements = [
  {
    id: 1,
    label: 'New',
    title: 'Biometric attendance rollout',
    detail: 'Phase-wise deployment begins across divisions from 15 Nov.'
  },
  {
    id: 2,
    label: 'Alert',
    title: 'Transfer cycle 2025',
    detail: 'Submit transfer preferences by 30 Nov for priority processing.'
  },
  {
    id: 3,
    label: 'Info',
    title: 'Service book digitization',
    detail: 'All departments must complete uploads by 10 Dec.'
  }
];

const insightCards = [
  { label: 'Attendance compliance', value: '98.4%', description: 'Biometric adherence over the last 30 days.' },
  { label: 'Leaves processed', value: '12,450', description: 'Average monthly approved leave applications.' },
  { label: 'Open transfers', value: '640', description: 'Live transfer requests awaiting review.' },
  { label: 'Reports generated', value: '4,320', description: 'Monthly compliance downloads.' }
];

module.exports = {
  portalStats,
  quickActions,
  announcements,
  insightCards
};

