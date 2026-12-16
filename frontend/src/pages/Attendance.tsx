
import WorkforceTable from '../components/WorkforceTable';

export default function Attendance() {

    return (
        <WorkforceTable
            module="attendance"
            title="Attendance Management"
            description="Monitor daily workforce attendance and working hours."
            columns={[
                { key: 'name', label: 'Employee' },
                { key: 'department', label: 'Department' },
                { key: 'date', label: 'Date' },
                { key: 'check_in', label: 'Check In' },
                { key: 'check_out', label: 'Check Out' },
                { key: 'status', label: 'Status' }
            ]}
        />
    );
}
