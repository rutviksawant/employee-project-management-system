package com.epm.employee_management.repository;

import com.epm.employee_management.entity.ProjectAssignment;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProjectAssignmentRepository
        extends JpaRepository<ProjectAssignment, Long> {
}