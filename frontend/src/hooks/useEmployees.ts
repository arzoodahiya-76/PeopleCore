
import {
    useQuery,
    useMutation,
    useQueryClient
} from '@tanstack/react-query';

import {
    getEmployees,
    createEmployee
} from '../api/employeeApi';

import type {
    Employee,
    CreateEmployee
} from '../types/employee';

export const useEmployees = () => {
    return useQuery<Employee[], Error>({
        queryKey: ['employees'],
        queryFn: getEmployees,
    });
};

export const useCreateEmployee = () => {
    const queryClient = useQueryClient();

    return useMutation<Employee, Error, CreateEmployee>({
        mutationFn: createEmployee,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['employees'],
            });
        },
    });
};
