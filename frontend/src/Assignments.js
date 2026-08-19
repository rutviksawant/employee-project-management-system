import React, { useEffect, useState } from "react";

function Assignments() {
  const [assignments, setAssignments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [projects, setProjects] = useState([]);

  const [employeeId, setEmployeeId] = useState("");
  const [projectId, setProjectId] = useState("");

  const loadData = async () => {
    try {
      const [assignmentRes, employeeRes, projectRes] =
        await Promise.all([
          fetch("http://localhost:8080/api/assignments"),
          fetch("http://localhost:8080/api/employees"),
          fetch("http://localhost:8080/api/projects")
        ]);

      const assignmentData = await assignmentRes.json();
      const employeeData = await employeeRes.json();
      const projectData = await projectRes.json();

      setAssignments(assignmentData);
      setEmployees(employeeData);
      setProjects(projectData);
    } catch (error) {
      console.error("Error loading assignments:", error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const createAssignment = async (e) => {
    e.preventDefault();

    if (!employeeId || !projectId) {
      alert("Please select an employee and project.");
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:8080/api/assignments?employeeId=${employeeId}&projectId=${projectId}`,
        {
          method: "POST"
        }
      );

      if (!response.ok) {
        const message = await response.text();
        throw new Error(message || "Assignment failed");
      }

      alert("Employee assigned to project!");

      setEmployeeId("");
      setProjectId("");

      loadData();
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  const deleteAssignment = async (id) => {
    if (!window.confirm("Remove this assignment?")) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:8080/api/assignments/${id}`,
        {
          method: "DELETE"
        }
      );

      if (!response.ok) {
        throw new Error("Could not remove assignment");
      }

      alert("Assignment removed!");

      loadData();
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  return (
    <div className="page">

      <div className="page-header">
        <div>
          <h1>Assignments</h1>
          <p>Assign employees to projects</p>
        </div>
      </div>

      <div className="employee-layout">

        {/* ASSIGNMENT FORM */}

        <div className="form-card">

          <h2>Assign Employee</h2>

          <form onSubmit={createAssignment}>

            <label>Employee</label>

            <select
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
              required
            >
              <option value="">Select Employee</option>

              {employees.map((employee) => (
                <option
                  key={employee.id}
                  value={employee.id}
                >
                  {employee.name}
                </option>
              ))}
            </select>

            <label>Project</label>

            <select
              value={projectId}
              onChange={(e) => setProjectId(e.target.value)}
              required
            >
              <option value="">Select Project</option>

              {projects.map((project) => (
                <option
                  key={project.id}
                  value={project.id}
                >
                  {project.name}
                </option>
              ))}
            </select>

            <button type="submit">
              Assign Employee
            </button>

          </form>

        </div>

        {/* ASSIGNMENT LIST */}

        <div className="table-card">

          <div className="table-header">
            <h2>Current Assignments</h2>
          </div>

          <div className="table-wrapper">

            <table>

              <thead>
                <tr>
                  <th>ID</th>
                  <th>Employee</th>
                  <th>Email</th>
                  <th>Project</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {assignments.map((assignment) => (

                  <tr key={assignment.id}>

                    <td>{assignment.id}</td>

                    <td>
                      {assignment.employee?.name || "—"}
                    </td>

                    <td>
                      {assignment.employee?.email || "—"}
                    </td>

                    <td>
                      {assignment.project?.name || "—"}
                    </td>

                    <td>
                      <button
                        className="delete-btn"
                        onClick={() =>
                          deleteAssignment(assignment.id)
                        }
                      >
                        Remove
                      </button>
                    </td>

                  </tr>

                ))}

                {assignments.length === 0 && (
                  <tr>
                    <td
                      colSpan="5"
                      className="empty"
                    >
                      No assignments found
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Assignments;