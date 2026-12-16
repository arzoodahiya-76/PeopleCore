
import EmployeeForm from '../components/employees/EmployeeForm';

export default function AddEmployee() {
    return (
        <div className="page">

            <div className="page-heading">
                <div>
                    <h1>Add Employee</h1>

                    <p>
                        Register a new employee in PeopleCore.
                    </p>
                </div>
            </div>

            <div className="panel">
                <EmployeeForm />
            </div>

        </div>
    );
}
