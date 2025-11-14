import { Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import EmployeeLogin from './pages/EmployeeLogin';
import Reports from './pages/Reports';
import Directory from './pages/Directory';
import Help from './pages/Help';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import ServicesLayout from './pages/services/Layout';
import ServicesOverview from './pages/services/Overview';
import ServiceRules from './pages/services/ServiceRules';
import HRMSManual from './pages/services/HRMSManual';
import SalaryTools from './pages/services/SalaryTools';
import LeaveDashboard from './pages/services/LeaveDashboard';
import DepartmentLinks from './pages/services/DepartmentLinks';
import UsefulForms from './pages/services/UsefulForms';

const App = () => (
  <Routes>
    <Route element={<MainLayout />}>
      <Route index element={<Home />} />
      <Route path="employee-login" element={<EmployeeLogin />} />
      <Route path="reports" element={<Reports />} />
      <Route path="directory" element={<Directory />} />
      <Route path="help" element={<Help />} />
      <Route path="contact" element={<Contact />} />
      <Route path="services" element={<ServicesLayout />}>
        <Route index element={<ServicesOverview />} />
        <Route path="rules" element={<ServiceRules />} />
        <Route path="manual" element={<HRMSManual />} />
        <Route path="salary-tools" element={<SalaryTools />} />
        <Route path="leave-dashboard" element={<LeaveDashboard />} />
        <Route path="department-links" element={<DepartmentLinks />} />
        <Route path="forms" element={<UsefulForms />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
);

export default App;
