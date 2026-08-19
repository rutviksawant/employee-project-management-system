import React, { useEffect, useState } from "react";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [employees, setEmployees] = useState([]);

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "TODO",
    dueDate: "",
    projectId: "",
    employeeId: ""
  });

  const loadData = async () => {
    try {
      const [tasksResponse, projectsResponse, employeesResponse] =
        await Promise.all([
          fetch("http://localhost:8080/api/tasks"),
          fetch("http://localhost:8080/api/projects"),
          fetch("http://localhost:8080/api/employees")
        ]);

      const tasksData = await tasksResponse.json();
      const projectsData = await projectsResponse.json();
      const employeesData = await employeesResponse.json();

      setTasks(tasksData);
      setProjects(projectsData);
      setEmployees(employeesData);
    } catch (error) {
      console.error("Error loading task data:", error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let url;

      if (editingId) {
        url = `http://localhost:8080/api/tasks/${editingId}`;
      } else {
        url =
          `http://localhost:8080/api/tasks` +
          `?projectId=${form.projectId}&employeeId=${form.employeeId}`;
      }

      const body = {
        title: form.title,
        description: form.description,
        status: form.status,
        dueDate: form.dueDate
      };

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
      });

      if (!response.ok) {
        throw new Error("Failed to save task");
      }

      alert(editingId ? "Task updated!" : "Task created!");

      resetForm();
      loadData();
    } catch (error) {
      console.error(error);
      alert("Could not save task");
    }
  };

  const resetForm = () => {
    setEditingId(null);

    setForm({
      title: "",
      description: "",
      status: "TODO",
      dueDate: "",
      projectId: "",
      employeeId: ""
    });
  };

  const editTask = (task) => {
    setEditingId(task.id);

    setForm({
      title: task.title || "",
      description: task.description || "",
      status: task.status || "TODO",
      dueDate: task.dueDate || "",
      projectId: task.project?.id || "",
      employeeId: task.assignedEmployee?.id || ""
    });
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Delete this task?")) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:8080/api/tasks/${id}`,
        {
          method: "DELETE"
        }
      );

      if (!response.ok) {
        throw new Error("Delete failed");
      }

      alert("Task deleted!");

      loadData();
    } catch (error) {
      console.error(error);
      alert("Could not delete task");
    }
  };

  const filteredTasks = tasks.filter((task) =>
    `${task.title} ${task.description} ${task.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="page">

      <div className="page-header">
        <div>
          <h1>Tasks</h1>
          <p>Manage employee tasks and assignments</p>
        </div>
      </div>

      <div className="employee-layout">

        {/* FORM */}

        <div className="form-card">

          <h2>
            {editingId ? "Edit Task" : "Create Task"}
          </h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="title"
              placeholder="Task Title"
              value={form.title}
              onChange={handleChange}
              required
            />

            <textarea
              name="description"
              placeholder="Task Description"
              value={form.description}
              onChange={handleChange}
              rows="4"
            />

            <label>Status</label>

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option value="TODO">TODO</option>
              <option value="IN_PROGRESS">IN PROGRESS</option>
              <option value="COMPLETED">COMPLETED</option>
            </select>

            <label>Due Date</label>

            <input
              type="date"
              name="dueDate"
              value={form.dueDate}
              onChange={handleChange}
            />

            {!editingId && (
              <>
                <label>Project</label>

                <select
                  name="projectId"
                  value={form.projectId}
                  onChange={handleChange}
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

                <label>Assign Employee</label>

                <select
                  name="employeeId"
                  value={form.employeeId}
                  onChange={handleChange}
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
              </>
            )}

            <button type="submit">
              {editingId ? "Update Task" : "Create Task"}
            </button>

            {editingId && (
              <button
                type="button"
                className="cancel-btn"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}

          </form>

        </div>

        {/* TASK TABLE */}

        <div className="table-card">

          <div className="table-header">

            <h2>Task List</h2>

            <input
              className="search-input"
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

          <div className="table-wrapper">

            <table>

              <thead>
                <tr>
                  <th>ID</th>
                  <th>Task</th>
                  <th>Status</th>
                  <th>Due Date</th>
                  <th>Project</th>
                  <th>Employee</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {filteredTasks.map((task) => (

                  <tr key={task.id}>

                    <td>{task.id}</td>

                    <td>
                      <strong>{task.title}</strong>
                      <br />
                      <small>{task.description}</small>
                    </td>

                    <td>{task.status}</td>

                    <td>{task.dueDate}</td>

                    <td>
                      {task.project?.name || "—"}
                    </td>

                    <td>
                      {task.assignedEmployee?.name || "—"}
                    </td>

                    <td>

                      <button
                        className="edit-btn"
                        onClick={() => editTask(task)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => deleteTask(task.id)}
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))}

                {filteredTasks.length === 0 && (
                  <tr>
                    <td
                      colSpan="7"
                      className="empty"
                    >
                      No tasks found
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

export default Tasks;
