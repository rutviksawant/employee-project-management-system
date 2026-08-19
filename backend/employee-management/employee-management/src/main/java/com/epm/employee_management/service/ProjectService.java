// package com.epm.employee_management.service;

// import com.epm.employee_management.entity.Project;
// import com.epm.employee_management.repository.ProjectRepository;
// import org.springframework.stereotype.Service;
// import com.epm.employee_management.entity.Employee;
// import com.epm.employee_management.repository.EmployeeRepository;

// import java.util.List;
// import java.util.Optional;

// @Service
// public class ProjectService {

//     private final ProjectRepository projectRepository;
//     private final EmployeeRepository employeeRepository;

//     public ProjectService(ProjectRepository projectRepository,
//             EmployeeRepository employeeRepository) {

//         this.projectRepository = projectRepository;
//         this.employeeRepository = employeeRepository;
//     }

//     // Get all projects
//     public List<Project> getAllProjects() {
//         return projectRepository.findAll();
//     }

//     // Get project by ID
//     public Optional<Project> getProjectById(Long id) {
//         return projectRepository.findById(id);
//     }

//     // Create project
//     public Project createProject(Project project) {
//         return projectRepository.save(project);
//     }

//     // Update project
//     public Project updateProject(Long id, Project projectDetails) {

//         Project project = projectRepository.findById(id)
//                 .orElseThrow(() -> new RuntimeException("Project not found"));

//         project.setName(projectDetails.getName());
//         project.setDescription(projectDetails.getDescription());
//         project.setStartDate(projectDetails.getStartDate());
//         project.setEndDate(projectDetails.getEndDate());

//         return projectRepository.save(project);
//     }

//     // Delete project
//     public void deleteProject(Long id) {

//         Project project = projectRepository.findById(id)
//                 .orElseThrow(() -> new RuntimeException("Project not found"));

//         projectRepository.delete(project);
//     }

//     public Project assignEmployeeToProject(Long projectId, Long employeeId) {

//         Project project = projectRepository.findById(projectId)
//                 .orElseThrow(() -> new RuntimeException("Project not found"));

//         Employee employee = employeeRepository.findById(employeeId)
//                 .orElseThrow(() -> new RuntimeException("Employee not found"));

//         project.getEmployees().add(employee);

//         return projectRepository.save(project);
//     }

//     public Project removeEmployeeFromProject(Long projectId, Long employeeId) {

//         Project project = projectRepository.findById(projectId)
//                 .orElseThrow(() -> new RuntimeException("Project not found"));

//         Employee employee = employeeRepository.findById(employeeId)
//                 .orElseThrow(() -> new RuntimeException("Employee not found"));

//         project.getEmployees().remove(employee);

//         return projectRepository.save(project);
//     }
// }

package com.epm.employee_management.service;

import com.epm.employee_management.entity.Project;
import com.epm.employee_management.repository.ProjectRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProjectService {

    private final ProjectRepository projectRepository;

    public ProjectService(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    public List<Project> getAllProjects() {
        return projectRepository.findAll();
    }

    public Optional<Project> getProjectById(Long id) {
        return projectRepository.findById(id);
    }

    public Project createProject(Project project) {
        return projectRepository.save(project);
    }

    public Project updateProject(Long id, Project projectDetails) {

        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Project not found"));

        project.setName(projectDetails.getName());
        project.setDescription(projectDetails.getDescription());
        project.setStartDate(projectDetails.getStartDate());
        project.setEndDate(projectDetails.getEndDate());

        return projectRepository.save(project);
    }

    public void deleteProject(Long id) {

        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Project not found"));

        projectRepository.delete(project);
    }

    public List<Project> searchProjects(String search) {
        return projectRepository.findByNameContainingIgnoreCase(search);
    }
}