
import { useState } from 'react';

import type { ReactNode } from 'react';

import {
    Search,
    RefreshCw
} from 'lucide-react';

import {
    useWorkforce
} from '../hooks/useWorkforce';

import type {
    WorkforceModule,
    WorkforceColumn,
    WorkforceRecord,
    WorkforceValue
} from '../types/workforce';

interface Props {
    module: WorkforceModule;
    title: string;
    description: string;
    columns: WorkforceColumn[];
    actions?: (row: WorkforceRecord) => ReactNode;
}

export default function WorkforceTable({
                                           module,
                                           title,
                                           description,
                                           columns,
                                           actions
                                       }: Props) {

    const [search, setSearch] = useState('');

    const {
        data = [],
        isLoading,
        isError,
        refetch,
        isFetching
    } = useWorkforce(module);

    const filtered = data.filter(row =>
        Object.values(row).some(value =>
            String(value ?? '')
                .toLowerCase()
                .includes(search.toLowerCase())
        )
    );

    function formatValue(
        value: WorkforceValue | undefined,
        column: WorkforceColumn
    ) {

        if (value == null) return '—';

        if (column.currency) {
            return new Intl.NumberFormat('en-IN', {
                style: 'currency',
                currency: 'INR',
                maximumFractionDigits: 2
            }).format(Number(value));
        }

        if (column.key === 'status') {
            return (
                <span className={
                          `wf-status ${String(value).toLowerCase()}`
                      }>
                    {String(value)}
                </span>
            );
        }

        return String(value);
    }

    return (
        <div className="wf-page">

            <div className="wf-heading">
                <div>
                    <h1>{title}</h1>
                    <p>{description}</p>
                </div>

                <button
                    className="wf-button"
                    onClick={() => refetch()}
                    disabled={isFetching}
                >
                    <RefreshCw size={16} />
                    Refresh
                </button>
            </div>

            <div className="wf-metric">
                <span>Total Records</span>
                <strong>{data.length}</strong>
                <small>Connected workforce data</small>
            </div>

            <div className="wf-panel">

                <div className="wf-toolbar">

                    <div className="wf-search">
                        <Search size={18} />

                        <input
                            placeholder="Search records..."
                            value={search}
                            onChange={e =>
                                setSearch(e.target.value)
                            }
                        />
                    </div>

                    <span>
                        {filtered.length} records
                    </span>

                </div>

                {isLoading && (
                    <p className="wf-message">
                        Loading records...
                    </p>
                )}

                {isError && (
                    <p className="wf-message wf-error">
                        Unable to retrieve data.
                        Check your Spring Boot server.
                    </p>
                )}

                {!isLoading && !isError && (
                    <div className="wf-table-scroll">

                        <table className="wf-table">

                            <thead>
                            <tr>
                                {columns.map(column => (
                                    <th key={column.key}>
                                        {column.label}
                                    </th>
                                ))}

                                {actions && <th>Actions</th>}
                            </tr>
                            </thead>

                            <tbody>
                            {filtered.map((row, index) => (
                                <tr key={
                                        String(
                                            row.id ??
                                            row.setting_key ??
                                            row.department ??
                                            index
                                        )
                                    }>

                                    {columns.map(column => (
                                        <td key={column.key}>
                                            {formatValue(
                                                row[column.key],
                                                column
                                            )}
                                        </td>
                                    ))}

                                    {actions && (
                                        <td>{actions(row)}</td>
                                    )}

                                </tr>
                            ))}

                            {filtered.length === 0 && (
                                <tr>
                                    <td colSpan={
                                            columns.length +
                                            (actions ? 1 : 0)
                                        }>
                                        No records found.
                                    </td>
                                </tr>
                            )}
                            </tbody>

                        </table>

                    </div>
                )}

            </div>
        </div>
    );
}
