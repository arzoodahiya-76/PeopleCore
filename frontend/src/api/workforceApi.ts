
import api from './axios';

import type {
    WorkforceModule,
    WorkforceRecord
} from '../types/workforce';

export async function getWorkforce(
    module: WorkforceModule
): Promise<WorkforceRecord[]> {

    const response = await api.get<WorkforceRecord[]>(
        `/workforce/${module}`
    );

    return response.data;
}

export async function updateLeave(
    id: number,
    status: 'Approved' | 'Rejected'
): Promise<void> {

    await api.patch(
        `/workforce/leaves/${id}`,
        { status }
    );
}

export async function updateSetting(
    key: string,
    value: string
): Promise<void> {

    await api.patch(
        '/workforce/settings',
        { key, value }
    );
}
