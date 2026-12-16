
import {
    useQuery,
    useMutation,
    useQueryClient
} from '@tanstack/react-query';

import {
    getWorkforce,
    updateLeave,
    updateSetting
} from '../api/workforceApi';

import type {
    WorkforceModule
} from '../types/workforce';

export function useWorkforce(
    module: WorkforceModule
) {
    return useQuery({
        queryKey: ['workforce', module],
        queryFn: () => getWorkforce(module),
    });
}

export function useUpdateLeave() {

    const client = useQueryClient();

    return useMutation({
        mutationFn: ({
                         id,
                         status
                     }: {
            id: number;
            status: 'Approved' | 'Rejected';
        }) => updateLeave(id, status),

        onSuccess: () => {
            client.invalidateQueries({
                queryKey: ['workforce', 'leaves']
            });

            client.invalidateQueries({
                queryKey: ['workforce', 'audit']
            });
        }
    });
}

export function useUpdateSetting() {

    const client = useQueryClient();

    return useMutation({
        mutationFn: ({
                         key,
                         value
                     }: {
            key: string;
            value: string;
        }) => updateSetting(key, value),

        onSuccess: () => {
            client.invalidateQueries({
                queryKey: ['workforce', 'settings']
            });

            client.invalidateQueries({
                queryKey: ['workforce', 'audit']
            });
        }
    });
}
