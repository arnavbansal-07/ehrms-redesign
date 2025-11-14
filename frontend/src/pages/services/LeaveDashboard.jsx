import PageHero from '../../components/PageHero';

const LeaveDashboard = () => (
  <PageHero
    eyebrow="Leave Dashboard"
    title="Real-time leave tracking"
    description="Visualize leave balances, approval queues, and pending applications for every division."
  >
    <ul className="list-disc space-y-2 pl-5 text-sm text-slate-600">
      <li>Live view of pending leave approvals with SLA indicators.</li>
      <li>Auto reminders to reporting officers for overdue requests.</li>
      <li>Integration with biometric attendance for discrepancy resolution.</li>
    </ul>
  </PageHero>
);

export default LeaveDashboard;

