
import api from './axios';

import type {
    Employee,
    CreateEmployee
} from '../types/employee';

export const getEmployees = async (): Promise<Employee[]> => {
    const response = await api.get<Employee[]>('/employees');

    return response.data;
};

export const createEmployee = async (
    employee: CreateEmployee
): Promise<Employee> => {
    const response = await api.post<Employee>(
        '/employees',
        employee
    );

    return response.data;
};
