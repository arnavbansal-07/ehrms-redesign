import { Link } from 'react-router-dom';

const QuickActions = ({ actions = [] }) => (
  <section id="services" className="space-y-6">
    <header>
      <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-500">Quick Actions</p>
      <h2 className="mt-2 text-3xl font-semibold text-slate-900">Access core services in one place</h2>
      <p className="text-slate-600">
        Secure login, registration, reports, and departmental workflows with guided experiences.
      </p>
    </header>
    <div className="grid gap-6 md:grid-cols-2">
      {actions.map((action) => (
        <article
          key={action.title}
          className="flex flex-col justify-between rounded-3xl border border-slate-100 bg-white p-6 shadow-lg shadow-slate-200/40 transition hover:-translate-y-0.5 hover:border-primary/30"
        >
          <div className="space-y-3">
            <h3 className="text-xl font-semibold text-slate-900">{action.title}</h3>
            <p className="text-slate-500">{action.description}</p>
          </div>
          <Link to={action.action || '#'} className="mt-6 text-sm font-semibold text-primary">
            Go to section →
          </Link>
        </article>
      ))}
    </div>
  </section>
);

export default QuickActions;

