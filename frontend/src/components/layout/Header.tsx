import { Activity } from 'lucide-react';

import { useEmployees } from '../../hooks/useEmployees';

export default function Header() {

    const { isSuccess, isError, isFetching } = useEmployees();

    return (
        <header className="header">

            <div>
        <span className="breadcrumb">
          PeopleCore / Workspace
        </span>
            </div>

            <div className="header-actions">

                <div className="connection-status">

                    <Activity size={17} />

                    <span>
            {isFetching
                ? 'Checking API'
                : isError
                    ? 'API unavailable'
                    : isSuccess
                        ? 'API reachable'
                        : 'Not verified'}
          </span>

                </div>

                <div className="profile-avatar">
                    PC
                </div>

            </div>

        </header>
    );
}