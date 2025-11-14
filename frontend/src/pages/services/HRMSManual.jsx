import PageHero from '../../components/PageHero';

const HRMSManual = () => (
  <PageHero
    eyebrow="HRMS Manual"
    title="eHRMS implementation handbook"
    description="Step-by-step user manuals for employees, department admins, and directorate reviewers."
  >
    <ol className="list-decimal space-y-2 pl-5 text-sm text-slate-600">
      <li>System prerequisites and onboarding checklist.</li>
      <li>Role-based dashboards, approvals, and escalation flow.</li>
      <li>Security best practices, audit trails, and reports.</li>
    </ol>
  </PageHero>
);

export default HRMSManual;

