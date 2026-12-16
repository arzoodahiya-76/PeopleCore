import { Link } from 'react-router-dom';

import type { Employee } from '../../types/employee';

export default function EmployeeTable({
                                          employees
                                      }: {
    employees: Employee[]
}) {

    return (

        <div className="table-container">

            <table className="employee-table">

                <thead>
                <tr>
                    <th>Employee</th>
                    <th>Department</th>
                    <th>Designation</th>
                    <th>Salary</th>
                    <th>Joining Date</th>
                    <th>Action</th>
                </tr>
                </thead>

                <tbody>

                {employees.map(employee => (

                    <tr key={employee.id}>

                        <td>

                            <div className="employee-cell">

                                <div className="employee-avatar">

                                    {employee.name
                                        .split(' ')
                                        .slice(0, 2)
                                        .map(word => word[0])
                                        .join('')
                                        .toUpperCase()}

                                </div>

                                <div>
                                    <strong>{employee.name}</strong>
                                    <p>{employee.email}</p>
                                </div>

                            </div>

                        </td>

                        <td>{employee.department}</td>

                        <td>{employee.designation}</td>

                        <td>
                            {employee.salary == null
                                ? '—'
                                : `₹${Number(employee.salary).toLocaleString('en-IN')}`}
                        </td>

                        <td>{employee.joiningDate}</td>

                        <td>
                            <Link
                                className="text-link"
                                to={`/employees/${employee.id}`}
                            >
                                View
                            </Link>
                        </td>

                    </tr>

                ))}

                </tbody>

            </table>

            {employees.length === 0 && (

                <div className="empty-state">
                    No employees found.
                </div>

            )}

        </div>

    );
}