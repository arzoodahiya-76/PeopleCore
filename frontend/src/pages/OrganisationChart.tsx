
import { useWorkforce } from '../hooks/useWorkforce';
import { Building2, Users } from 'lucide-react';

export default function OrganisationChart() {

    const {
        data = [],
        isLoading,
        isError
    } = useWorkforce('organisation');

    const departments = [
        ...new Set(
            data.map(row =>
                String(row.department ?? 'Unassigned')
            )
        )
    ];

    if (isLoading) return <p>Loading organisation...</p>;

    if (isError) return <p>Unable to load organisation.</p>;

    return (
        <div className="wf-page">

            <div className="wf-heading">
                <div>
                    <h1>Organisation Chart</h1>
                    <p>
                        Explore departments and reporting relationships.
                    </p>
                </div>
            </div>

            <div className="wf-org-root">
                <Building2 size={30} />
                <h2>PeopleCore Technologies</h2>
                <p>{departments.length} Departments</p>
            </div>

            <div className="wf-org-grid">

                {departments.map(department => {

                    const members = data.filter(row =>
                        String(
                            row.department ?? 'Unassigned'
                        ) === department
                    );

                    const head = members.find(row =>
                        row.manager === 'Department Head'
                    );

                    return (
                        <div
                            className="wf-panel wf-org-card"
                            key={department}
                        >

                            <Users size={22} />

                            <h3>{department}</h3>

                            <div className="wf-org-head">
                                <strong>
                                    {String(head?.name ?? 'Unassigned')}
                                </strong>
                                <small>Department Head</small>
                            </div>

                            {members
                                .filter(row => row.id !== head?.id)
                                .map(row => (
                                    <div
                                        className="wf-org-member"
                                        key={String(row.id)}
                                    >
                                        <strong>
                                            {String(row.name)}
                                        </strong>
                                        <small>
                                            {String(row.designation ?? '—')}
                                        </small>
                                        <small>
                                            Reports to: {String(row.manager)}
                                        </small>
                                    </div>
                                ))
                            }

                        </div>
                    );
                })}

            </div>
        </div>
    );
}
