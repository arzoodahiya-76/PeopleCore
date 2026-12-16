import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';

import type { Employee } from '../../types/employee';

export default function DepartmentChart({
                                            employees
                                        }: {
    employees: Employee[]
}) {

    const departments = employees.reduce<Record<string, number>>(
        (acc, employee) => {

            const department = employee.department || 'Unassigned';

            acc[department] = (acc[department] || 0) + 1;

            return acc;

        }, {}
    );

    const data = Object.entries(departments).map(
        ([name, employees]) => ({
            name,
            employees,
        })
    );

    return (

        <section className="panel">

            <h3>Department Distribution</h3>

            <p className="muted">
                Employee distribution across departments
            </p>

            {data.length === 0 ? (

                <div className="empty-state">
                    No employee data available.
                </div>

            ) : (

                <ResponsiveContainer width="100%" height={280}>

                    <BarChart data={data}>

                        <CartesianGrid
                            strokeDasharray="3 3"
                            vertical={false}
                        />

                        <XAxis dataKey="name" />

                        <YAxis allowDecimals={false} />

                        <Tooltip />

                        <Bar
                            dataKey="employees"
                            fill="#6D28D9"
                            radius={[5, 5, 0, 0]}
                        />

                    </BarChart>

                </ResponsiveContainer>

            )}

        </section>

    );
}