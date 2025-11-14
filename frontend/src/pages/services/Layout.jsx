import { NavLink, Outlet } from 'react-router-dom';

const serviceNav = [
  { label: 'Overview', to: '/services' },
  { label: 'Employee Rules', to: '/services/rules' },
  { label: 'HRMS Manual', to: '/services/manual' },
  { label: 'eSalary Tools', to: '/services/salary-tools' },
  { label: 'Leave Dashboard', to: '/services/leave-dashboard' },
  { label: 'Department Links', to: '/services/department-links' },
  { label: 'Useful Forms', to: '/services/forms' }
];

const ServicesLayout = () => (
  <div className="space-y-6">
    <div className="flex flex-wrap gap-2 rounded-3xl border border-slate-100 bg-white p-4 shadow-lg shadow-slate-200/40">
      {serviceNav.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `rounded-full px-4 py-2 text-sm font-semibold transition ${
              isActive ? 'bg-primary text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </div>
    <Outlet />
  </div>
);

export default ServicesLayout;

