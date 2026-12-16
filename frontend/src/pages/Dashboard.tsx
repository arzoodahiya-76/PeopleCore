import {
    Users,
    Building2,
    Wallet,
    TrendingUp,
    Plus
} from 'lucide-react';

import { Link } from 'react-router-dom';

import { useEmployees } from '../hooks/useEmployees';

import StatCard from '../components/dashboard/StatCard';
import DepartmentChart from '../components/dashboard/DepartmentChart';
import EmployeeTable from '../components/employees/EmployeeTable';

export default function Dashboard() {

    const { data, isLoading, isError, refetch } = useEmployees();

    if (isLoading) {
        return <div className="panel">Loading workforce data...</div>;
    }

    if (isError) {
        return (
            <div className="panel">
                Unable to connect to the employee API.

                <button onClick={() => refetch()}>
                    Retry
                </button>
            </div>
        );
    }

    const employees = data ?? [];

    const departmentCount = new Set(
        employees.map(e => e.department).filter(Boolean)
    ).size;

    const salaryRecords = employees.filter(
        employee => employee.salary != null
    );

    const totalSalary = salaryRecords.reduce(
        (sum, employee) => sum + Number(employee.salary),
        0
    );

    const averageSalary = salaryRecords.length
        ? totalSalary / salaryRecords.length
        : 0;

    const currency = (value: number) =>
        `₹${Math.round(value).toLocaleString('en-IN')}`;

    return (

        <>

            <div className="page-heading">

                <div>

                    <h1>Workforce Overview</h1>

                    <p>
                        Manage your people. Empower your organisation.
                    </p>

                </div>

                <Link
                    to="/employees/add"
                    className="primary-button"
                >
                    <Plus size={18} />
                    Add Employee
                </Link>

            </div>

            <div className="stats-grid">

                <StatCard
                    title="Total Employees"
                    value={employees.length}
                    icon={Users}
                    description="Registered workforce"
                />

                <StatCard
                    title="Departments"
                    value={departmentCount}
                    icon={Building2}
                    description="Business divisions"
                />

                <StatCard
                    title="Salary Expenditure"
                    value={currency(totalSalary)}
                    icon={Wallet}
                    description="Total recorded salaries"
                />

                <StatCard
                    title="Average Salary"
                    value={currency(averageSalary)}
                    icon={TrendingUp}
                    description="Average recorded compensation"
                />

            </div>

            <DepartmentChart employees={employees} />

            <section className="panel">

                <div className="section-heading">

                    <h3>Employee Directory</h3>

                    <Link to="/employees" className="text-link">
                        View all employees
                    </Link>

                </div>

                <EmployeeTable employees={employees.slice(0, 5)} />

            </section>

        </>

    );
}