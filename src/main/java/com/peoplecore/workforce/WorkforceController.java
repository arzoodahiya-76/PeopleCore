
package com.peoplecore.workforce;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/workforce")
public class WorkforceController {

    private final WorkforceService service;

    public WorkforceController(WorkforceService service) {
        this.service = service;
    }

    @GetMapping("/organisation")
    public List<Map<String, Object>> organisation() {
        return service.organisation();
    }

    @GetMapping("/attendance")
    public List<Map<String, Object>> attendance() {
        return service.attendance();
    }

    @GetMapping("/leaves")
    public List<Map<String, Object>> leaves() {
        return service.leaves();
    }

    @PatchMapping("/leaves/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void updateLeave(
            @PathVariable long id,
            @RequestBody Map<String, String> body) {

        service.updateLeave(id, body.get("status"));
    }

    @GetMapping("/payroll")
    public List<Map<String, Object>> payroll() {
        return service.payroll();
    }

    @GetMapping("/performance")
    public List<Map<String, Object>> performance() {
        return service.performance();
    }

    @GetMapping("/reports")
    public List<Map<String, Object>> reports() {
        return service.reports();
    }

    @GetMapping("/audit")
    public List<Map<String, Object>> auditLogs() {
        return service.auditLogs();
    }

    @GetMapping("/settings")
    public List<Map<String, Object>> settings() {
        return service.settings();
    }

    @PatchMapping("/settings")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void updateSetting(
            @RequestBody Map<String, String> body) {

        service.updateSetting(
                body.get("key"),
                body.get("value")
        );
    }
}
