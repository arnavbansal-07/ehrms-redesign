import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import MegaMenu from './MegaMenu';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Employee Login', to: '/employee-login' },
  { label: 'Reports', to: '/reports' },
  { label: 'Directory', to: '/directory' },
  { label: 'Help', to: '/help' },
  { label: 'Contact', to: '/contact' }
];

const serviceLinks = [
  { label: 'Employee Service Rules', href: '/services/rules' },
  { label: 'HRMS Manual', href: '/services/manual' },
  { label: 'eSalary Tools', href: '/services/salary-tools' },
  { label: 'Leave Dashboard', href: '/services/leave-dashboard' },
  { label: 'Department Links', href: '/services/department-links' },
  { label: 'Useful Forms', href: '/services/forms' }
];

const Header = () => {
  const [isMegaOpen, setIsMegaOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMegaOpen(false);
    setIsMobileNavOpen(false);
  }, [location.pathname]);

  const navLinkClass = ({ isActive }) =>
    `rounded-full px-3 py-2 transition hover:bg-primary/10 hover:text-primary ${
      isActive ? 'bg-primary/10 text-primary' : 'text-slate-600'
    }`;

  const handleMegaBlur = () => {
    setTimeout(() => setIsMegaOpen(false), 150);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white font-semibold drop-shadow-brand">
            UP
          </div>
          <div>
            <p className="text-sm uppercase tracking-widest text-slate-500">eHRMS UP</p>
            <p className="text-lg font-semibold text-slate-900">Government of Uttar Pradesh</p>
          </div>
        </Link>
        <nav className="hidden items-center gap-3 text-sm font-medium md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={navLinkClass}>
              {link.label}
            </NavLink>
          ))}
          <div
            className="relative"
            onMouseEnter={() => setIsMegaOpen(true)}
            onMouseLeave={() => setIsMegaOpen(false)}
            onFocusCapture={() => setIsMegaOpen(true)}
            onBlurCapture={handleMegaBlur}
          >
            <NavLink to="/services" className={navLinkClass}>
              Services
            </NavLink>
            <MegaMenu isOpen={isMegaOpen} links={serviceLinks} />
          </div>
        </nav>
        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 text-slate-600 md:hidden"
          onClick={() => setIsMobileNavOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          <span className="sr-only">Toggle navigation</span>
          <div className="space-y-1.5">
            <span className="block h-0.5 w-6 rounded-full bg-current" />
            <span className="block h-0.5 w-6 rounded-full bg-current" />
            <span className="block h-0.5 w-6 rounded-full bg-current" />
          </div>
        </button>
      </div>

      {isMobileNavOpen && (
        <div className="md:hidden">
          <div className="fixed inset-0 z-20 bg-slate-900/40" onClick={() => setIsMobileNavOpen(false)} />
          <nav className="fixed inset-y-0 right-0 z-30 w-72 space-y-2 overflow-y-auto border-l border-slate-100 bg-white p-6 text-sm font-semibold text-slate-700 shadow-2xl">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={({ isActive }) => `block rounded-2xl px-3 py-2 ${isActive ? 'bg-primary/10 text-primary' : 'hover:bg-slate-50'}`}>
                {link.label}
              </NavLink>
            ))}
            <NavLink to="/services" className={({ isActive }) => `block rounded-2xl px-3 py-2 ${isActive ? 'bg-primary/10 text-primary' : 'hover:bg-slate-50'}`}>
              Services Overview
            </NavLink>
            <div className="space-y-1 rounded-2xl border border-slate-100 bg-slate-50 p-3">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Service Links</p>
              {serviceLinks.map((link) => (
                <NavLink key={link.href} to={link.href} className="block rounded-xl px-2 py-1 hover:bg-white">
                  {link.label}
                </NavLink>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
