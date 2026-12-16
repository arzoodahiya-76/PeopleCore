
export interface Employee {
    id: number;
    name: string;
    email: string;
    department: string;
    designation: string;
    salary: number;
    joiningDate: string;
}

export type CreateEmployee = Omit<Employee, 'id'>;
