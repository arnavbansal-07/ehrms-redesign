const PageHero = ({ eyebrow, title, description, children }) => (
  <section className="rounded-3xl border border-slate-100 bg-white p-8 shadow-xl shadow-slate-200/30">
    {eyebrow && (
      <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-500">{eyebrow}</p>
    )}
    <h1 className="mt-3 text-3xl font-semibold text-slate-900">{title}</h1>
    <p className="mt-2 text-slate-600">{description}</p>
    {children && <div className="mt-6">{children}</div>}
  </section>
);

export default PageHero;

