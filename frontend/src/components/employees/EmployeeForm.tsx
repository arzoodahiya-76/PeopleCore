import { useForm } from 'react-hook-form';

import { z } from 'zod';

import { zodResolver } from '@hookform/resolvers/zod';

import { useNavigate } from 'react-router-dom';

import { useCreateEmployee } from '../../hooks/useEmployees';

const schema = z.object({

    name: z.string().trim().min(2, 'Enter a valid name'),

    email: z.string().email('Enter a valid email'),

    department: z.string().trim().min(1, 'Department is required'),

    designation: z.string().trim().min(1, 'Designation is required'),

    salary: z.number().min(0, 'Salary cannot be negative'),

    joiningDate: z.string().min(1, 'Joining date is required'),

});

type FormData = z.infer<typeof schema>;

export default function EmployeeForm() {

    const navigate = useNavigate();

    const mutation = useCreateEmployee();

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    const onSubmit = (data: FormData) => {

        mutation.mutate(data, {
            onSuccess: () => {
                navigate('/employees');
            },
        });

    };

    return (

        <form
            className="employee-form"
            onSubmit={handleSubmit(onSubmit)}
        >

            <h3>Personal Information</h3>

            <div className="form-grid">

                <div className="form-field">

                    <label>Full Name</label>

                    <input
                        {...register('name')}
                        placeholder="Enter full name"
                    />

                    <small>{errors.name?.message}</small>

                </div>

                <div className="form-field">

                    <label>Email Address</label>

                    <input
                        type="email"
                        {...register('email')}
                        placeholder="employee@example.com"
                    />

                    <small>{errors.email?.message}</small>

                </div>

            </div>

            <h3>Employment Information</h3>

            <div className="form-grid">

                <div className="form-field">

                    <label>Department</label>

                    <input
                        {...register('department')}
                        placeholder="Engineering"
                    />

                    <small>{errors.department?.message}</small>

                </div>

                <div className="form-field">

                    <label>Designation</label>

                    <input
                        {...register('designation')}
                        placeholder="Software Engineer"
                    />

                    <small>{errors.designation?.message}</small>

                </div>

                <div className="form-field">

                    <label>Joining Date</label>

                    <input
                        type="date"
                        {...register('joiningDate')}
                    />

                    <small>{errors.joiningDate?.message}</small>

                </div>

                <div className="form-field">

                    <label>Salary (₹)</label>

                    <input
                        type="number"
                        min="0"
                        step="0.01"
                        {...register('salary', {
                            valueAsNumber: true
                        })}
                    />

                    <small>{errors.salary?.message}</small>

                </div>

            </div>

            {mutation.isError && (

                <p className="error-message">
                    Unable to save employee. Check the submitted data
                    and backend connection.
                </p>

            )}

            <div className="form-actions">

                <button
                    type="button"
                    className="secondary-button"
                    onClick={() => navigate('/employees')}
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    className="primary-button"
                    disabled={mutation.isPending}
                >

                    {mutation.isPending
                        ? 'Saving Employee...'
                        : 'Create Employee'}

                </button>

            </div>

        </form>

    );
}