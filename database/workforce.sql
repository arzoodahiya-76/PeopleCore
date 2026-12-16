
-- 1. Organisation hierarchy

ALTER TABLE employees
ADD COLUMN IF NOT EXISTS manager_id BIGINT
REFERENCES employees(id) ON DELETE SET NULL;


-- 2. Attendance

CREATE TABLE IF NOT EXISTS attendance (
    id BIGSERIAL PRIMARY KEY,
    employee_id BIGINT NOT NULL
        REFERENCES employees(id),
    attendance_date DATE NOT NULL,
    check_in TIME,
    check_out TIME,
    status VARCHAR(20) NOT NULL
        CHECK (status IN (
            'Present', 'Absent', 'Remote', 'Late'
        )),
    UNIQUE(employee_id, attendance_date)
);


-- 3. Leave Management

CREATE TABLE IF NOT EXISTS leave_requests (
    id BIGSERIAL PRIMARY KEY,
    employee_id BIGINT NOT NULL
        REFERENCES employees(id),
    leave_type VARCHAR(30) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    reason TEXT,
    status VARCHAR(20) DEFAULT 'Pending'
        CHECK (status IN (
            'Pending', 'Approved', 'Rejected'
        )),
    CHECK (end_date >= start_date),
    UNIQUE(employee_id, start_date, end_date)
);


-- 4. Payroll

CREATE TABLE IF NOT EXISTS payroll (
    id BIGSERIAL PRIMARY KEY,
    employee_id BIGINT NOT NULL
        REFERENCES employees(id),
    pay_month DATE NOT NULL,
    basic_salary NUMERIC(15,2) NOT NULL,
    allowances NUMERIC(15,2) DEFAULT 0,
    deductions NUMERIC(15,2) DEFAULT 0,
    status VARCHAR(20) DEFAULT 'Pending',
    UNIQUE(employee_id, pay_month)
);


-- 5. Performance

CREATE TABLE IF NOT EXISTS performance (
    id BIGSERIAL PRIMARY KEY,
    employee_id BIGINT NOT NULL
        REFERENCES employees(id),
    review_date DATE NOT NULL,
    rating NUMERIC(3,1)
        CHECK (rating BETWEEN 1 AND 5),
    goals_completed INTEGER,
    total_goals INTEGER,
    feedback TEXT,
    UNIQUE(employee_id, review_date)
);


-- 6. Audit Logs

CREATE TABLE IF NOT EXISTS audit_logs (
    id BIGSERIAL PRIMARY KEY,
    action VARCHAR(100) NOT NULL,
    module VARCHAR(50) NOT NULL,
    performed_by VARCHAR(100),
    details TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- 7. Company Settings

CREATE TABLE IF NOT EXISTS company_settings (
    setting_key VARCHAR(100) PRIMARY KEY,
    setting_value VARCHAR(255) NOT NULL
);


-- 8. Organisation hierarchy sample data

WITH department_heads AS (
    SELECT DISTINCT ON (department)
        id, department
    FROM employees
    WHERE department IS NOT NULL
    ORDER BY department, salary DESC NULLS LAST, id
)
UPDATE employees e
SET manager_id = h.id
FROM department_heads h
WHERE e.department = h.department
AND e.id <> h.id
AND e.manager_id IS NULL;


-- 9. Generate attendance for weekdays
-- during the last seven calendar days

INSERT INTO attendance (
    employee_id,
    attendance_date,
    check_in,
    check_out,
    status
)
SELECT
    e.id,
    d.day::DATE,

    CASE
        WHEN (e.id + EXTRACT(DAY FROM d.day)::INT) % 10 = 0
        THEN NULL
        WHEN e.id % 7 = 0
        THEN TIME '10:15'
        ELSE TIME '09:00'
    END,

    CASE
        WHEN (e.id + EXTRACT(DAY FROM d.day)::INT) % 10 = 0
        THEN NULL
        ELSE TIME '18:00'
    END,

    CASE
        WHEN (e.id + EXTRACT(DAY FROM d.day)::INT) % 10 = 0
        THEN 'Absent'
        WHEN e.id % 7 = 0 THEN 'Late'
        WHEN e.id % 5 = 0 THEN 'Remote'
        ELSE 'Present'
    END

FROM employees e

CROSS JOIN generate_series(
    CURRENT_DATE - 7,
    CURRENT_DATE - 1,
    INTERVAL '1 day'
) AS d(day)

WHERE EXTRACT(ISODOW FROM d.day) <= 5
AND (
    e.joining_date IS NULL
    OR d.day::DATE >= e.joining_date
)

ON CONFLICT (employee_id, attendance_date)
DO NOTHING;


-- 10. Generate sample leave requests

INSERT INTO leave_requests (
    employee_id,
    leave_type,
    start_date,
    end_date,
    reason,
    status
)
SELECT
    id,
    CASE
        WHEN id % 3 = 0 THEN 'Sick Leave'
        WHEN id % 3 = 1 THEN 'Casual Leave'
        ELSE 'Annual Leave'
    END,
    CURRENT_DATE + 2,
    CURRENT_DATE + 4,
    'Synthetic demonstration request',
    CASE
        WHEN id % 3 = 0 THEN 'Approved'
        WHEN id % 3 = 1 THEN 'Pending'
        ELSE 'Rejected'
    END
FROM employees
ORDER BY id
LIMIT 10

ON CONFLICT (employee_id, start_date, end_date)
DO NOTHING;


-- 11. Generate demonstration payroll
-- Assuming recorded employee salary is monthly

INSERT INTO payroll (
    employee_id,
    pay_month,
    basic_salary,
    allowances,
    deductions,
    status
)
SELECT
    id,
    DATE_TRUNC('month', CURRENT_DATE)::DATE,
    salary,
    salary * 0.15,
    salary * 0.08,
    CASE
        WHEN id % 4 = 0 THEN 'Pending'
        ELSE 'Processed'
    END
FROM employees
WHERE salary IS NOT NULL

ON CONFLICT (employee_id, pay_month)
DO NOTHING;


-- 12. Generate performance reviews

INSERT INTO performance (
    employee_id,
    review_date,
    rating,
    goals_completed,
    total_goals,
    feedback
)
SELECT
    id,
    CURRENT_DATE,
    3.5 + (id % 4) * 0.5,
    6 + (id % 5),
    10,
    CASE
        WHEN id % 3 = 0
        THEN 'Excellent collaboration and delivery'
        WHEN id % 3 = 1
        THEN 'Consistent performance and ownership'
        ELSE 'Good progress with scope for improvement'
    END
FROM employees

ON CONFLICT (employee_id, review_date)
DO NOTHING;


-- 13. Demonstration audit records

INSERT INTO audit_logs (
    action, module, performed_by, details
)
SELECT
    'Demo dataset initialized',
    'System',
    'System',
    'Synthetic workforce records generated'
WHERE NOT EXISTS (
    SELECT 1 FROM audit_logs
    WHERE action = 'Demo dataset initialized'
);


-- 14. Company preferences

INSERT INTO company_settings (
    setting_key, setting_value
)
VALUES
    ('Company Name', 'PeopleCore Technologies'),
    ('Currency', 'INR'),
    ('Working Hours', '09:00 - 18:00'),
    ('Working Days', 'Monday - Friday'),
    ('Theme', 'Royal Violet'),
    ('Timezone', 'Asia/Kolkata'),
    ('Financial Year', 'April - March')
ON CONFLICT (setting_key) DO NOTHING;


-- 15. Database indexes

CREATE INDEX IF NOT EXISTS idx_attendance_employee
ON attendance(employee_id);

CREATE INDEX IF NOT EXISTS idx_leave_status
ON leave_requests(status);

CREATE INDEX IF NOT EXISTS idx_payroll_month
ON payroll(pay_month);

CREATE INDEX IF NOT EXISTS idx_employee_department
ON employees(department);
