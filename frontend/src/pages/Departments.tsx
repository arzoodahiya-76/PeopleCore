import { Building2 } from 'lucide-react';

import { useEmployees } from '../hooks/useEmployees';

export default function Departments() {

    const { data, isLoading, isError } = useEmployees();

    if (isLoading) return <p>Loading departments...</p>;

    if (isError) return <p>Unable to retrieve departments.</p>;

    const employees = data ?? [];

    const departments = [
        ...new Set(employees.map(e => e.department).filter(Boolean))
    ];

    return (

        <>

            <div className="page-heading">

                <div>
                    <h1>Departments</h1>
                    <p>Explore your organisation's business divisions.</p>
                </div>

            </div>

            <div className="department-grid">

                {departments.map(department => {

                    const members = employees.filter(
                        employee => employee.department === department
                    );

                    return (

                        <div className="panel" key={department}>

                            <div className="stat-icon">
                                <Building2 size={24} />
                            </div>

                            <h3>{department}</h3>

                            <p>{members.length} Employees</p>

                        </div>

                    );

                })}

            </div>

            {departments.length === 0 && (
                <div className="panel">
                    No departments available.
                </div>
            )}

        </>

    );
}