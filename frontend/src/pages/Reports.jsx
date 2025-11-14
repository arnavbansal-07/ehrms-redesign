import PageHero from '../components/PageHero';

const reports = [
  { name: 'Vacancy Report', detail: 'Department-wise vacancy matrix with cadre filters.' },
  { name: 'Attendance Summary', detail: 'Consolidated biometric compliance snapshot.' },
  { name: 'Transfer Report', detail: 'Current transfer cycle status with timelines.' }
];

const Reports = () => (
  <PageHero
    eyebrow="Reports"
    title="Generate compliance-ready reports"
    description="Access standardized report templates for vacancies, attendance, transfers, and payroll compliance."
  >
    <div className="grid gap-4 md:grid-cols-3">
      {reports.map((report) => (
        <article
          key={report.name}
          className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm shadow-slate-200/60"
        >
          <h3 className="text-lg font-semibold text-slate-900">{report.name}</h3>
          <p className="mt-2 text-sm text-slate-600">{report.detail}</p>
          <button className="mt-4 rounded-full border border-primary px-4 py-2 text-sm font-semibold text-primary">
            Prepare report
          </button>
        </article>
      ))}
    </div>
  </PageHero>
);

export default Reports;

