import { Link } from 'react-router-dom';

const MegaMenu = ({ isOpen, links }) => {
  if (!isOpen) return null;

  return (
    <div className="absolute left-1/2 top-full z-20 mt-4 w-[640px] -translate-x-1/2 rounded-3xl border border-slate-100 bg-white p-6 shadow-2xl shadow-slate-300/40">
      <div className="grid grid-cols-2 gap-4">
        {links.map((link) => (
          <Link
            key={link.href}
            to={link.href}
            className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-primary/40 hover:bg-white hover:text-primary"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default MegaMenu;

