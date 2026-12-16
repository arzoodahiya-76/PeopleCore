import { useParams } from 'react-router-dom';

import { useEmployees } from '../hooks/useEmployees';

export default function EmployeeProfile() {

    const { id } = useParams();

    const { data, isLoading, isError } = useEmployees();

    if (isLoading) {
        return <p>Loading employee...</p>;
    }

    if (isError) {
        return <p>Unable to retrieve employee.</p>;
    }

    const employee = data?.find(
        item => String(item.id) === id
    );

    if (!employee) {
        return <p>Employee not found.</p>;
    }

    return (

        <>

            <div className="page-heading">

                <div>
                    <h1>{employee.name}</h1>
                    <p>{employee.designation}</p>
                </div>

            </div>

            <section className="panel">

                <h3>Employee Information</h3>

                <div className="profile-grid">

                    <div>
                        <p>Employee ID</p>
                        <strong>{employee.id}</strong>
                    </div>

                    <div>
                        <p>Email</p>
                        <strong>{employee.email}</strong>
                    </div>

                    <div>
                        <p>Department</p>
                        <strong>{employee.department}</strong>
                    </div>

                    <div>
                        <p>Designation</p>
                        <strong>{employee.designation}</strong>
                    </div>

                    <div>
                        <p>Joining Date</p>
                        <strong>{employee.joiningDate}</strong>
                    </div>

                    <div>
                        <p>Salary</p>
                        <strong>
                            {employee.salary == null
                                ? '—'
                                : `₹${Number(employee.salary).toLocaleString('en-IN')}`}
                        </strong>
                    </div>

                </div>

            </section>

        </>

    );
}