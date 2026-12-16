
import WorkforceTable from '../components/WorkforceTable';

export default function Payroll() {

    return (
        <WorkforceTable
            module="payroll"
            title="Payroll Management"
            description="View demonstration salaries, allowances, deductions and net compensation."
            columns={[
                { key: 'name', label: 'Employee' },
                { key: 'department', label: 'Department' },
                { key: 'pay_month', label: 'Pay Month' },
                {
                    key: 'basic_salary',
                    label: 'Basic Salary',
                    currency: true
                },
                {
                    key: 'allowances',
                    label: 'Allowances',
                    currency: true
                },
                {
                    key: 'deductions',
                    label: 'Deductions',
                    currency: true
                },
                {
                    key: 'net_salary',
                    label: 'Net Salary',
                    currency: true
                },
                { key: 'status', label: 'Status' }
            ]}
        />
    );
}
