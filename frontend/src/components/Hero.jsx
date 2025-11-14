import { Link } from 'react-router-dom';

const Hero = ({ stats }) => (
  <section className="grid gap-10 rounded-3xl border border-slate-100 bg-white p-10 shadow-xl shadow-slate-200/40 lg:grid-cols-2">
    <div className="space-y-6">
      <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-500">
        Modern Government HR Platform
      </p>
      <h1 className="text-4xl font-semibold leading-tight text-slate-900">
        Unified services for every Uttar Pradesh employee
      </h1>
      <p className="text-lg text-slate-600">
        Process leaves, attendance, transfers, promotions, and service records through a transparent, mobile-first
        experience tailored for departments and employees.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link
          className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 font-semibold text-white shadow-lg shadow-primary/30 transition hover:translate-y-0.5"
          to="/employee-login"
        >
          Employee Login
        </Link>
        <Link
          className="inline-flex items-center justify-center rounded-full border border-slate-200 px-6 py-3 font-semibold text-slate-700 transition hover:border-primary hover:text-primary"
          to="/services"
        >
          Explore Services
        </Link>
      </div>
      <dl className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-100 p-4">
          <dt className="text-sm text-slate-500">Integrated Services</dt>
          <dd className="text-3xl font-semibold text-primary">{stats?.services || 0}+</dd>
        </div>
        <div className="rounded-2xl border border-slate-100 p-4">
          <dt className="text-sm text-slate-500">Active Employees</dt>
          <dd className="text-3xl font-semibold text-primary">
            {stats?.employees ? stats.employees.toLocaleString() : '—'}
          </dd>
        </div>
        <div className="rounded-2xl border border-slate-100 p-4">
          <dt className="text-sm text-slate-500">Portal Availability</dt>
          <dd className="text-3xl font-semibold text-primary">{stats?.availability || '—'}</dd>
        </div>
        <div className="rounded-2xl border border-slate-100 p-4">
          <dt className="text-sm text-slate-500">Service Uptime</dt>
          <dd className="text-3xl font-semibold text-primary">{stats?.uptime || '—'}</dd>
        </div>
      </dl>
    </div>
    <div className="rounded-3xl border border-primary/10 bg-gradient-to-br from-primary/10 to-secondary/10 p-8 text-primary">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.4em] text-secondary">Secure & Transparent</p>
        <p className="text-3xl font-semibold text-secondary">
          24/7 monitoring with live analytics, biometric attendance, and proactive alerts across every department.
        </p>
      </div>
    </div>
  </section>
);

export default Hero;

