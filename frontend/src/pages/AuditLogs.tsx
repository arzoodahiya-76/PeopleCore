
import WorkforceTable from '../components/WorkforceTable';

export default function AuditLogs() {

    return (
        <WorkforceTable
            module="audit"
            title="Audit Logs"
            description="Monitor recorded system activities and administrative changes."
            columns={[
                { key: 'id', label: 'Log ID' },
                { key: 'action', label: 'Action' },
                { key: 'module', label: 'Module' },
                {
                    key: 'performed_by',
                    label: 'Performed By'
                },
                { key: 'details', label: 'Details' },
                { key: 'created_at', label: 'Timestamp' }
            ]}
        />
    );
}
