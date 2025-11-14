import PageHero from '../components/PageHero';

const contacts = [
  { name: 'Personnel Directorate', phone: '0522-000-000', email: 'dir-personnel@up.gov.in' },
  { name: 'Finance & eSalary', phone: '0522-111-111', email: 'finance-hrms@up.gov.in' },
  { name: 'IT Support Cell', phone: '0522-222-222', email: 'itsupport@up.gov.in' }
];

const Directory = () => (
  <PageHero
    eyebrow="Directory"
    title="Department contacts directory"
    description="Reach the right team for transfers, salary processing, biometric maintenance, or help desk escalations."
  >
    <div className="divide-y divide-slate-100 rounded-2xl border border-slate-100 bg-white">
      {contacts.map((contact) => (
        <div key={contact.email} className="flex flex-col gap-2 p-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-semibold text-slate-900">{contact.name}</p>
            <p className="text-sm text-slate-600">{contact.email}</p>
          </div>
          <p className="text-sm text-slate-500">{contact.phone}</p>
        </div>
      ))}
    </div>
  </PageHero>
);

export default Directory;

