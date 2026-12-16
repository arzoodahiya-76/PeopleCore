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
import ComingSoon from './pages/ComingSoon';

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
                element={<ComingSoon title="Organisation Chart" />}
            />

            <Route
                path="attendance"
                element={<ComingSoon title="Attendance" />}
            />

            <Route
                path="leaves"
                element={<ComingSoon title="Leave Management" />}
            />

            <Route
                path="payroll"
                element={<ComingSoon title="Payroll" />}
            />

            <Route
                path="performance"
                element={<ComingSoon title="Performance" />}
            />

            <Route
                path="reports"
                element={<ComingSoon title="Reports and Analytics" />}
            />

            <Route
                path="audit"
                element={<ComingSoon title="Audit Logs" />}
            />

            <Route
                path="settings"
                element={<ComingSoon title="Settings" />}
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