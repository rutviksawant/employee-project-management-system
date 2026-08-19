package com.epm.employee_management.controller;

import com.epm.employee_management.entity.Employee;
import com.epm.employee_management.entity.Project;
import com.epm.employee_management.entity.ProjectAssignment;
import com.epm.employee_management.repository.EmployeeRepository;
import com.epm.employee_management.repository.ProjectAssignmentRepository;
import com.epm.employee_management.repository.ProjectRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/assignments")
@CrossOrigin(origins = "http://localhost:3000")
public class ProjectAssignmentController {

    private final ProjectAssignmentRepository assignmentRepository;
    private final EmployeeRepository employeeRepository;
    private final ProjectRepository projectRepository;

    public ProjectAssignmentController(
            ProjectAssignmentRepository assignmentRepository,
            EmployeeRepository employeeRepository,
            ProjectRepository projectRepository) {

        this.assignmentRepository = assignmentRepository;
        this.employeeRepository = employeeRepository;
        this.projectRepository = projectRepository;
    }

    @GetMapping
    public List<ProjectAssignment> getAllAssignments() {
        return assignmentRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<?> assignEmployee(
            @RequestParam Long employeeId,
            @RequestParam Long projectId) {

        Employee employee = employeeRepository
                .findById(employeeId)
                .orElse(null);

        Project project = projectRepository
                .findById(projectId)
                .orElse(null);

        if (employee == null) {
            return ResponseEntity
                    .badRequest()
                    .body("Employee not found");
        }

        if (project == null) {
            return ResponseEntity
                    .badRequest()
                    .body("Project not found");
        }

        ProjectAssignment assignment = new ProjectAssignment();

        assignment.setEmployee(employee);
        assignment.setProject(project);

        return ResponseEntity.ok(
                assignmentRepository.save(assignment));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> removeAssignment(
            @PathVariable Long id) {

        if (!assignmentRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        assignmentRepository.deleteById(id);

        return ResponseEntity.noContent().build();
    }
}