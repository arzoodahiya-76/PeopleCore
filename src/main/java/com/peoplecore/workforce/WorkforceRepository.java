
package com.peoplecore.workforce;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Map;

@Repository
public class WorkforceRepository {

    private final JdbcTemplate jdbc;

    public WorkforceRepository(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    public List<Map<String, Object>> organisation() {
        return jdbc.queryForList("""
            SELECT
                e.id,
                e.name,
                e.department,
                e.designation,
                COALESCE(m.name, 'Department Head')
                    AS manager
            FROM employees e
            LEFT JOIN employees m
                ON e.manager_id = m.id
            ORDER BY e.department, e.name
        """);
    }

    public List<Map<String, Object>> attendance() {
        return jdbc.queryForList("""
            SELECT
                a.id,
                e.name,
                e.department,
                a.attendance_date AS date,
                a.check_in::TEXT AS check_in,
                a.check_out::TEXT AS check_out,
                a.status
            FROM attendance a
            JOIN employees e
                ON a.employee_id = e.id
            ORDER BY a.attendance_date DESC, e.name
        """);
    }

    public List<Map<String, Object>> leaves() {
        return jdbc.queryForList("""
            SELECT
                l.id,
                e.name,
                e.department,
                l.leave_type,
                l.start_date,
                l.end_date,
                l.reason,
                l.status
            FROM leave_requests l
            JOIN employees e
                ON l.employee_id = e.id
            ORDER BY l.id DESC
        """);
    }

    public int updateLeave(long id, String status) {
        return jdbc.update("""
            UPDATE leave_requests
            SET status = ?
            WHERE id = ?
            AND status = 'Pending'
        """, status, id);
    }

    public List<Map<String, Object>> payroll() {
        return jdbc.queryForList("""
            SELECT
                p.id,
                e.name,
                e.department,
                p.pay_month,
                p.basic_salary,
                p.allowances,
                p.deductions,
                p.basic_salary
                    + p.allowances
                    - p.deductions AS net_salary,
                p.status
            FROM payroll p
            JOIN employees e
                ON p.employee_id = e.id
            ORDER BY p.pay_month DESC, e.name
        """);
    }

    public List<Map<String, Object>> performance() {
        return jdbc.queryForList("""
            SELECT
                p.id,
                e.name,
                e.department,
                p.review_date,
                p.rating,
                p.goals_completed,
                p.total_goals,
                p.feedback
            FROM performance p
            JOIN employees e
                ON p.employee_id = e.id
            ORDER BY p.rating DESC, e.name
        """);
    }

    public List<Map<String, Object>> reports() {
        return jdbc.queryForList("""
            SELECT
                department,
                COUNT(*) AS employees,
                SUM(salary) AS total_salary,
                ROUND(AVG(salary), 2) AS average_salary,
                MAX(salary) AS highest_salary
            FROM employees
            GROUP BY department
            ORDER BY employees DESC
        """);
    }

    public List<Map<String, Object>> auditLogs() {
        return jdbc.queryForList("""
            SELECT *
            FROM audit_logs
            ORDER BY created_at DESC, id DESC
        """);
    }

    public void addAudit(
            String action,
            String module,
            String details) {

        jdbc.update("""
            INSERT INTO audit_logs
            (action, module, performed_by, details)
            VALUES (?, ?, ?, ?)
        """, action, module, "Demo Operator", details);
    }

    public List<Map<String, Object>> settings() {
        return jdbc.queryForList("""
            SELECT setting_key, setting_value
            FROM company_settings
            ORDER BY setting_key
        """);
    }

    public int updateSetting(String key, String value) {
        return jdbc.update("""
            UPDATE company_settings
            SET setting_value = ?
            WHERE setting_key = ?
        """, value, key);
    }
}
