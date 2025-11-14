import PageHero from '../../components/PageHero';

const SalaryTools = () => (
  <PageHero
    eyebrow="eSalary"
    title="Payroll and eSalary tools"
    description="Generate salary slips, arrears, and compliance-ready statements synced with Treasury systems."
  >
    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
        <p className="text-sm font-semibold text-slate-900">Salary Slip</p>
        <p className="text-sm text-slate-600">Download monthly statements with digital signatures.</p>
      </div>
      <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
        <p className="text-sm font-semibold text-slate-900">Arrear Calculator</p>
        <p className="text-sm text-slate-600">Auto-calculates arrears and DA revisions.</p>
      </div>
    </div>
  </PageHero>
);

export default SalaryTools;

