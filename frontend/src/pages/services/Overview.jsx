import PageHero from '../../components/PageHero';

const ServicesOverview = () => (
  <PageHero
    eyebrow="Services"
    title="Unified employee and department services"
    description="Use the quick links below to manage everyday workflows—from attendance validation to department-wide transfers."
  >
    <div className="grid gap-4 md:grid-cols-3">
      <article className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
        <p className="text-sm font-semibold text-slate-900">Attendance & Leave</p>
        <p className="text-sm text-slate-600">Real-time biometric sync, leave calendar, and approvals.</p>
      </article>
      <article className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
        <p className="text-sm font-semibold text-slate-900">Transfers & Promotions</p>
        <p className="text-sm text-slate-600">Track status, review recommendations, and manage seniority lists.</p>
      </article>
      <article className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
        <p className="text-sm font-semibold text-slate-900">Payroll & eSalary</p>
        <p className="text-sm text-slate-600">Salary slips, arrears, and compliance-ready statements.</p>
      </article>
    </div>
  </PageHero>
);

export default ServicesOverview;

