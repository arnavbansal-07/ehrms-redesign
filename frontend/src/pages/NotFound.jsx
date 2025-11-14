import { Link } from 'react-router-dom';

const NotFound = () => (
  <section className="rounded-3xl border border-slate-100 bg-white p-10 text-center shadow-xl shadow-slate-200/40">
    <p className="text-sm font-semibold uppercase tracking-[0.4em] text-slate-500">404</p>
    <h1 className="mt-4 text-3xl font-semibold text-slate-900">Page not found</h1>
    <p className="mt-2 text-slate-600">The requested resource could not be located. Return to the home page.</p>
    <Link to="/" className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 font-semibold text-white">
      Back to home
    </Link>
  </section>
);

export default NotFound;

