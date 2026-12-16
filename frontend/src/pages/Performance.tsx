
import WorkforceTable from '../components/WorkforceTable';

export default function Performance() {

    return (
        <WorkforceTable
            module="performance"
            title="Performance Management"
            description="Track employee ratings, goals and performance reviews."
            columns={[
                { key: 'name', label: 'Employee' },
                { key: 'department', label: 'Department' },
                { key: 'review_date', label: 'Review Date' },
                { key: 'rating', label: 'Rating / 5' },
                {
                    key: 'goals_completed',
                    label: 'Completed Goals'
                },
                {
                    key: 'total_goals',
                    label: 'Total Goals'
                },
                { key: 'feedback', label: 'Feedback' }
            ]}
        />
    );
}
