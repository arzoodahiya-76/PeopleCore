import { useState } from 'react';

import { Link } from 'react-router-dom';

import { Plus, Search } from 'lucide-react';

import { useEmployees } from '../hooks/useEmployees';

import EmployeeTable from '../components/employees/EmployeeTable';

export default function Employees() {

    const { data, isLoading, isError } = useEmployees();

    const [search, setSearch] = useState('');

    const [department, setDepartment] = useState('');

    const employees = data ?? [];

    const departments = [
        ...new Set(employees.map(e => e.department).filter(Boolean))
    ];

    const filtered = employees.filter(employee => {

        const matchesSearch =
            employee.name.toLowerCase().includes(search.toLowerCase()) ||
            employee.email.toLowerCase().includes(search.toLowerCase()) ||
            String(employee.id).includes(search);

        const matchesDepartment =
            !department || employee.department === department;

        return matchesSearch && matchesDepartment;

    });

    return (

        <>

            <div className="page-heading">

                <div>
                    <h1>Employees</h1>
                    <p>Manage your organisation's workforce.</p>
                </div>

                <Link to="/employees/add" className="primary-button">
                    <Plus size={18} />
                    Add Employee
                </Link>

            </div>

            <section className="panel">

                <div className="table-toolbar">

                    <div className="search-box">

                        <Search size={18} />

                        <input
                            placeholder="Search employees..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />

                    </div>

                    <select
                        value={department}
                        onChange={e => setDepartment(e.target.value)}
                    >

                        <option value="">All Departments</option>

                        {departments.map(item => (
                            <option key={item}>{item}</option>
                        ))}

                    </select>

                </div>

                {isLoading ? (

                    <p>Loading employees...</p>

                ) : isError ? (

                    <p>Unable to retrieve employees.</p>

                ) : (

                    <>

                        <p className="muted">
                            {filtered.length} employees found
                        </p>

                        <EmployeeTable employees={filtered} />

                    </>

                )}

            </section>

        </>

    );
}