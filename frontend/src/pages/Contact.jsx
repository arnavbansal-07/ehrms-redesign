import PageHero from '../components/PageHero';
import ContactForm from '../components/ContactForm';

const Contact = () => (
  <>
    <PageHero
      eyebrow="Contact"
      title="Directorate help desk"
      description="Route issues to the correct cell—policy clarifications, HRMS technical support, or escalation management."
    >
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
          <p className="text-sm font-semibold text-slate-900">Help Desk</p>
          <p className="text-sm text-slate-600">1800-000-000<br />support@ehrms.up.gov.in</p>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
          <p className="text-sm font-semibold text-slate-900">Escalations</p>
          <p className="text-sm text-slate-600">0522-000-111<br />grievance@ehrms.up.gov.in</p>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
          <p className="text-sm font-semibold text-slate-900">Office</p>
          <p className="text-sm text-slate-600">Personnel Directorate, Lucknow<br />Mon–Fri · 9 AM – 6 PM</p>
        </div>
      </div>
    </PageHero>
    <ContactForm />
  </>
);

export default Contact;

