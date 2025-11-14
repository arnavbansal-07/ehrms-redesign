import { Link } from 'react-router-dom';

const Announcements = ({ items = [] }) => (
  <section className="grid gap-6 lg:grid-cols-2">
    <article className="rounded-3xl border border-slate-100 bg-white p-8 shadow-xl shadow-slate-200/30">
      <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-500">Announcements</p>
      <h2 className="mt-3 text-3xl font-semibold text-slate-900">Latest updates from eHRMS</h2>
      <ul className="mt-6 space-y-4">
        {items.map((announcement) => (
          <li key={announcement.id} className="flex gap-4 rounded-2xl border border-slate-100 p-4">
            <span className="inline-flex h-10 w-20 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              {announcement.label}
            </span>
            <div>
              <p className="font-semibold text-slate-900">{announcement.title}</p>
              <p className="text-sm text-slate-500">{announcement.detail}</p>
            </div>
          </li>
        ))}
      </ul>
      <Link to="/help" className="mt-6 inline-flex text-sm font-semibold text-primary">
        View all announcements →
      </Link>
    </article>
    <article className="rounded-3xl border border-slate-100 bg-white p-8 shadow-xl shadow-slate-200/30">
      <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-500">How it works</p>
      <h2 className="mt-3 text-3xl font-semibold text-slate-900">Transparent workflows</h2>
      <ol className="mt-6 space-y-4 text-slate-600">
        <li>
          <strong className="text-slate-900">1. Authenticate</strong> – Secure login with employee ID and OTP validations.
        </li>
        <li>
          <strong className="text-slate-900">2. Submit Requests</strong> – Initiate leaves, transfers, and service updates in guided forms.
        </li>
        <li>
          <strong className="text-slate-900">3. Department Review</strong> – Heads track, comment, and approve digitally.
        </li>
        <li>
          <strong className="text-slate-900">4. Real-time Tracking</strong> – Employees receive instant status notifications and reports.
        </li>
      </ol>
    </article>
  </section>
);

export default Announcements;

