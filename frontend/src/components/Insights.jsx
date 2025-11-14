const Insights = ({ cards = [] }) => (
  <section id="reports" className="space-y-6">
    <header>
      <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-500">Operational Insights</p>
      <h2 className="mt-2 text-3xl font-semibold text-slate-900">Real-time dashboards and analytics</h2>
      <p className="text-slate-600">
        Keep track of workforce planning, attendance, and compliance through dynamic dashboards.
      </p>
    </header>
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <article key={card.label} className="rounded-3xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-200/30">
          <p className="text-xs uppercase tracking-[0.4em] text-slate-500">{card.label}</p>
          <p className="mt-4 text-3xl font-semibold text-slate-900">{card.value}</p>
          <p className="mt-2 text-sm text-slate-500">{card.description}</p>
        </article>
      ))}
    </div>
  </section>
);

export default Insights;

