import PageHero from '../components/PageHero';
import ContactForm from '../components/ContactForm';

const EmployeeLogin = () => (
  <>
    <PageHero
      eyebrow="Employee Login"
      title="Secure employee access"
      description="Authenticate using your employee credentials to view attendance, leave balances, and salary slips."
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
          <p className="text-sm font-semibold text-slate-900">Login requirements</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
            <li>Employee ID and registered mobile number</li>
            <li>OTP verification for new sessions</li>
            <li>Use official devices for sensitive actions</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
          <p className="text-sm font-semibold text-slate-900">Need help?</p>
          <p className="mt-2 text-sm text-slate-600">
            Contact the directorate help desk for reset or access-related queries. Response time is typically under 24
            hours.
          </p>
        </div>
      </div>
    </PageHero>
    <ContactForm />
  </>
);

export default EmployeeLogin;

