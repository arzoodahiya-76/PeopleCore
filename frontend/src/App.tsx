
import OrganisationChart from './pages/OrganisationChart';
import Attendance from './pages/Attendance';
import LeaveManagement from './pages/LeaveManagement';
import Payroll from './pages/Payroll';
import Performance from './pages/Performance';
import Reports from './pages/Reports';
import AuditLogs from './pages/AuditLogs';
import Settings from './pages/Settings';

import './styles/workforce.css';


import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom';

import DashboardLayout from './layouts/DashboardLayout';

import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import AddEmployee from './pages/AddEmployee';
import EmployeeProfile from './pages/EmployeeProfile';
import Departments from './pages/Departments';


export default function App() {

  return (

      <BrowserRouter>

        <Routes>

          <Route element={<DashboardLayout />}>

            <Route index element={<Dashboard />} />

            <Route
                path="employees"
                element={<Employees />}
            />

            <Route
                path="employees/add"
                element={<AddEmployee />}
            />

            <Route
                path="employees/:id"
                element={<EmployeeProfile />}
            />

            <Route
                path="departments"
                element={<Departments />}
            />

            <Route
                path="organisation"
                element={<OrganisationChart />}
            />

            <Route
                path="attendance"
                element={<Attendance />}
            />


            <Route
                path="leave"
                element={<LeaveManagement />}
            />
            <Route
                path="payroll"
                element={<Payroll />}
            />

            <Route
                path="performance"
                element={<Performance />}
            />

            <Route
                path="reports"
                element={<Reports />}
            />

            <Route
                path="audit"
                element={<AuditLogs />}
            />

            <Route
                path="settings"
                element={<Settings />}
            />

            <Route
                path="*"
                element={<h1>Page not found</h1>}
            />

          </Route>

        </Routes>

      </BrowserRouter>

  );
}