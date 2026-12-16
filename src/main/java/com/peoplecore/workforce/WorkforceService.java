
package com.peoplecore.workforce;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.util.List;
import java.util.Map;

@Service
public class WorkforceService {

    private final WorkforceRepository repository;

    public WorkforceService(WorkforceRepository repository) {
        this.repository = repository;
    }

    public List<Map<String, Object>> organisation() {
        return repository.organisation();
    }

    public List<Map<String, Object>> attendance() {
        return repository.attendance();
    }

    public List<Map<String, Object>> leaves() {
        return repository.leaves();
    }

    public List<Map<String, Object>> payroll() {
        return repository.payroll();
    }

    public List<Map<String, Object>> performance() {
        return repository.performance();
    }

    public List<Map<String, Object>> reports() {
        return repository.reports();
    }

    public List<Map<String, Object>> auditLogs() {
        return repository.auditLogs();
    }

    public List<Map<String, Object>> settings() {
        return repository.settings();
    }

    @Transactional
    public void updateLeave(long id, String status) {

        if (!"Approved".equals(status)
                && !"Rejected".equals(status)) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid leave status"
            );
        }

        int updated = repository.updateLeave(id, status);

        if (updated == 0) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Leave request missing or already processed"
            );
        }

        repository.addAudit(
                "Leave " + status,
                "Leave Management",
                "Leave request #" + id
        );
    }

    @Transactional
    public void updateSetting(String key, String value) {

        if (value == null
                || value.isBlank()
                || value.length() > 255) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid setting value"
            );
        }

        if (repository.updateSetting(key, value) == 0) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Setting not found"
            );
        }

        repository.addAudit(
                "Setting Updated",
                "Settings",
                key + " updated"
        );
    }
}
