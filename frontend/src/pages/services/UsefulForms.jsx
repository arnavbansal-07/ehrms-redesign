import PageHero from '../../components/PageHero';

const forms = [
  { name: 'Leave Application', description: 'Standard leave request form with OTP workflow.' },
  { name: 'Transfer Request', description: 'Upload supporting documents and preference order.' },
  { name: 'Promotion Recommendation', description: 'Department panel submission with document checklist.' }
];

const UsefulForms = () => (
  <PageHero
    eyebrow="Useful Forms"
    title="Download official forms"
    description="Templates and fillable forms required for day-to-day HRMS operations."
  >
    <div className="space-y-3">
      {forms.map((form) => (
        <article key={form.name} className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
          <p className="font-semibold text-slate-900">{form.name}</p>
          <p className="text-sm text-slate-600">{form.description}</p>
          <button className="mt-3 rounded-full border border-primary px-4 py-2 text-sm font-semibold text-primary">
            Download form
          </button>
        </article>
      ))}
    </div>
  </PageHero>
);

export default UsefulForms;

