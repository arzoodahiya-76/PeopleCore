
import WorkforceTable from '../components/WorkforceTable';

import {
    useUpdateLeave
} from '../hooks/useWorkforce';

export default function LeaveManagement() {

    const mutation = useUpdateLeave();

    return (
        <>
            {mutation.isError && (
                <p className="wf-message wf-error">
                    Unable to update leave request.
                    It may already have been processed.
                </p>
            )}

            {mutation.isSuccess && (
                <p className="wf-message">
                    Leave decision saved successfully.
                </p>
            )}

            <WorkforceTable
                module="leaves"
                title="Leave Management"
                description="Review employee leave requests and manage approvals."
                columns={[
                    { key: 'name', label: 'Employee' },
                    { key: 'leave_type', label: 'Leave Type' },
                    { key: 'start_date', label: 'From' },
                    { key: 'end_date', label: 'To' },
                    { key: 'reason', label: 'Reason' },
                    { key: 'status', label: 'Status' }
                ]}

                actions={row => (
                    row.status === 'Pending' ? (
                        <div className="wf-actions">

                            <button
                                className="wf-approve"
                                disabled={mutation.isPending}
                                onClick={() =>
                                    mutation.mutate({
                                        id: Number(row.id),
                                        status: 'Approved'
                                    })
                                }
                            >
                                Approve
                            </button>

                            <button
                                className="wf-reject"
                                disabled={mutation.isPending}
                                onClick={() =>
                                    mutation.mutate({
                                        id: Number(row.id),
                                        status: 'Rejected'
                                    })
                                }
                            >
                                Reject
                            </button>

                        </div>
                    ) : (
                        <span>Processed</span>
                    )
                )}
            />
        </>
    );
}
