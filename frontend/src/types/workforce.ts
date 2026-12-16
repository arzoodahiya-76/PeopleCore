
export type WorkforceModule =
    | 'organisation'
    | 'attendance'
    | 'leaves'
    | 'payroll'
    | 'performance'
    | 'reports'
    | 'audit'
    | 'settings';

export type WorkforceValue =
    string | number | boolean | null;

export type WorkforceRecord =
    Record<string, WorkforceValue>;

export interface WorkforceColumn {
    key: string;
    label: string;
    currency?: boolean;
}
