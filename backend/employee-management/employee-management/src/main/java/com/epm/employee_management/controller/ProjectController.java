// package com.epm.employee_management.controller;

// import com.epm.employee_management.entity.Project;
// import com.epm.employee_management.service.ProjectService;
// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.*;

// import java.util.List;

// @RestController
// @RequestMapping("/api/projects")
// @CrossOrigin(origins = "http://localhost:3000")
// public class ProjectController {

//     private final ProjectService projectService;

//     public ProjectController(ProjectService projectService) {
//         this.projectService = projectService;
//     }

//     // GET all projects
//     @GetMapping
//     public List<Project> getAllProjects() {
//         return projectService.getAllProjects();
//     }

//     // GET project by ID
//     @GetMapping("/{id}")
//     public ResponseEntity<Project> getProjectById(@PathVariable Long id) {

//         return projectService.getProjectById(id)
//                 .map(ResponseEntity::ok)
//                 .orElse(ResponseEntity.notFound().build());
//     }

//     // CREATE project
//     @PostMapping
//     public ResponseEntity<Project> createProject(
//             @RequestBody Project project) {

//         return ResponseEntity.ok(
//                 projectService.createProject(project));
//     }

//     @PostMapping("/{projectId}/employees/{employeeId}")
//     public ResponseEntity<Project> assignEmployee(
//             @PathVariable Long projectId,
//             @PathVariable Long employeeId) {

//         return ResponseEntity.ok(
//                 projectService.assignEmployeeToProject(projectId, employeeId));
//     }

//     // UPDATE project
//     @PutMapping("/{id}")
//     public ResponseEntity<Project> updateProject(
//             @PathVariable Long id,
//             @RequestBody Project project) {

//         return ResponseEntity.ok(
//                 projectService.updateProject(id, project));
//     }

//     // DELETE project
//     @DeleteMapping("/{id}")
//     public ResponseEntity<Void> deleteProject(
//             @PathVariable Long id) {

//         projectService.deleteProject(id);

//         return ResponseEntity.noContent().build();
//     }

//     @DeleteMapping("/{projectId}/employees/{employeeId}")
//     public ResponseEntity<Project> removeEmployee(
//             @PathVariable Long projectId,
//             @PathVariable Long employeeId) {

//         return ResponseEntity.ok(
//                 projectService.removeEmployeeFromProject(projectId, employeeId));
//     }
// }

package com.epm.employee_management.controller;

import com.epm.employee_management.entity.Project;
import com.epm.employee_management.service.ProjectService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/projects")
@CrossOrigin(origins = "http://localhost:3000")
public class ProjectController {

    private final ProjectService projectService;

    public ProjectController(ProjectService projectService) {
        this.projectService = projectService;
    }

    @GetMapping
    public List<Project> getAllProjects(
            @RequestParam(required = false) String search) {

        if (search != null && !search.isBlank()) {
            return projectService.searchProjects(search);
        }

        return projectService.getAllProjects();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Project> getProjectById(
            @PathVariable Long id) {

        return projectService.getProjectById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Project> createProject(
            @RequestBody Project project) {

        return ResponseEntity.ok(
                projectService.createProject(project));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Project> updateProject(
            @PathVariable Long id,
            @RequestBody Project project) {

        return ResponseEntity.ok(
                projectService.updateProject(id, project));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProject(
            @PathVariable Long id) {

        projectService.deleteProject(id);

        return ResponseEntity.noContent().build();
    }
}