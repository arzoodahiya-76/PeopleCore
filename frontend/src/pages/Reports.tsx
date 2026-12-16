
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer
} from 'recharts';

import WorkforceTable from '../components/WorkforceTable';

import { useWorkforce } from '../hooks/useWorkforce';

export default function Reports() {

    const { data = [] } = useWorkforce('reports');

    const chartData = data.map(row => ({
        department: String(
            row.department ?? 'Unassigned'
        ),
        employees: Number(row.employees ?? 0),
        averageSalary: Number(row.average_salary ?? 0)
    }));

    return (
        <div className="wf-page">

            <div className="wf-chart-grid">

                <div className="wf-panel wf-chart">
                    <h3>Employees by Department</h3>

                    <ResponsiveContainer
                        width="100%"
                        height={300}
                    >
                        <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" />

                            <XAxis
                                dataKey="department"
                                tick={{ fontSize: 10 }}
                                interval={0}
                            />

                            <YAxis allowDecimals={false} />

                            <Tooltip />

                            <Bar
                                dataKey="employees"
                                fill="#6D28D9"
                                radius={[6, 6, 0, 0]}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="wf-panel wf-chart">
                    <h3>Average Salary by Department</h3>

                    <ResponsiveContainer
                        width="100%"
                        height={300}
                    >
                        <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" />

                            <XAxis
                                dataKey="department"
                                tick={{ fontSize: 10 }}
                                interval={0}
                            />

                            <YAxis />

                            <Tooltip />

                            <Bar
                                dataKey="averageSalary"
                                fill="#A78BFA"
                                radius={[6, 6, 0, 0]}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

            </div>

            <WorkforceTable
                module="reports"
                title="Reports & Analytics"
                description="Department-level workforce and compensation analysis."
                columns={[
                    { key: 'department', label: 'Department' },
                    { key: 'employees', label: 'Employees' },
                    {
                        key: 'total_salary',
                        label: 'Total Salary',
                        currency: true
                    },
                    {
                        key: 'average_salary',
                        label: 'Average Salary',
                        currency: true
                    },
                    {
                        key: 'highest_salary',
                        label: 'Highest Salary',
                        currency: true
                    }
                ]}
            />

        </div>
    );
}
