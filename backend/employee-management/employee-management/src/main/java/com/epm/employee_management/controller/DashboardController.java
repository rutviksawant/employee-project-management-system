package com.epm.employee_management.controller;

import com.epm.employee_management.repository.EmployeeRepository;
import com.epm.employee_management.repository.ProjectRepository;
import com.epm.employee_management.repository.ProjectAssignmentRepository;
import com.epm.employee_management.repository.TaskRepository;

import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "http://localhost:3000")
public class DashboardController {

    private final EmployeeRepository employeeRepository;
    private final ProjectRepository projectRepository;
    private final ProjectAssignmentRepository assignmentRepository;
    private final TaskRepository taskRepository;

    public DashboardController(
            EmployeeRepository employeeRepository,
            ProjectRepository projectRepository,
            ProjectAssignmentRepository assignmentRepository,
            TaskRepository taskRepository) {

        this.employeeRepository = employeeRepository;
        this.projectRepository = projectRepository;
        this.assignmentRepository = assignmentRepository;
        this.taskRepository = taskRepository;
    }

    @GetMapping
    public Map<String, Long> getDashboard() {

        Map<String, Long> dashboard = new HashMap<>();

        dashboard.put("totalEmployees", employeeRepository.count());
        dashboard.put("totalProjects", projectRepository.count());
        dashboard.put("totalAssignments", assignmentRepository.count());
        dashboard.put("totalTasks", taskRepository.count());

        return dashboard;
    }
}