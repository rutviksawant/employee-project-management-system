import React, { useEffect, useState } from "react";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    startDate: "",
    endDate: ""
  });

  const loadProjects = async () => {
    try {
      const response = await fetch(
        "http://localhost:8080/api/projects"
      );

      const data = await response.json();
      setProjects(data);
    } catch (error) {
      console.error("Error loading projects:", error);
    }
  };

  useEffect(() => {
    loadProjects();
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
      const url = editingId
        ? `http://localhost:8080/api/projects/${editingId}`
        : "http://localhost:8080/api/projects";

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      if (!response.ok) {
        throw new Error("Failed to save project");
      }

      alert(editingId ? "Project updated!" : "Project added!");

      setForm({
        name: "",
        description: "",
        startDate: "",
        endDate: ""
      });

      setEditingId(null);

      loadProjects();
    } catch (error) {
      console.error(error);
      alert("Could not save project");
    }
  };

  const editProject = (project) => {
    setEditingId(project.id);

    setForm({
      name: project.name || "",
      description: project.description || "",
      startDate: project.startDate || "",
      endDate: project.endDate || ""
    });
  };

  const deleteProject = async (id) => {
    if (!window.confirm("Delete this project?")) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:8080/api/projects/${id}`,
        {
          method: "DELETE"
        }
      );

      if (!response.ok) {
        throw new Error("Delete failed");
      }

      alert("Project deleted!");

      loadProjects();
    } catch (error) {
      console.error(error);
      alert("Could not delete project");
    }
  };

  const filteredProjects = projects.filter((project) =>
    `${project.name} ${project.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="page">

      <div className="page-header">
        <div>
          <h1>Projects</h1>
          <p>Manage company projects</p>
        </div>
      </div>

      <div className="employee-layout">

        {/* FORM */}

        <div className="form-card">

          <h2>
            {editingId ? "Edit Project" : "Add Project"}
          </h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Project Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <textarea
              name="description"
              placeholder="Project Description"
              value={form.description}
              onChange={handleChange}
              rows="4"
            />

            <label>Start Date</label>

            <input
              type="date"
              name="startDate"
              value={form.startDate}
              onChange={handleChange}
            />

            <label>End Date</label>

            <input
              type="date"
              name="endDate"
              value={form.endDate}
              onChange={handleChange}
            />

            <button type="submit">
              {editingId ? "Update Project" : "Add Project"}
            </button>

            {editingId && (
              <button
                type="button"
                className="cancel-btn"
                onClick={() => {
                  setEditingId(null);

                  setForm({
                    name: "",
                    description: "",
                    startDate: "",
                    endDate: ""
                  });
                }}
              >
                Cancel
              </button>
            )}

          </form>

        </div>

        {/* PROJECT TABLE */}

        <div className="table-card">

          <div className="table-header">

            <h2>Project List</h2>

            <input
              className="search-input"
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

          <div className="table-wrapper">

            <table>

              <thead>

                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Actions</th>
                </tr>

              </thead>

              <tbody>

                {filteredProjects.map((project) => (

                  <tr key={project.id}>

                    <td>{project.id}</td>

                    <td>{project.name}</td>

                    <td>{project.description}</td>

                    <td>{project.startDate}</td>

                    <td>{project.endDate}</td>

                    <td>

                      <button
                        className="edit-btn"
                        onClick={() => editProject(project)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => deleteProject(project.id)}
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))}

                {filteredProjects.length === 0 && (

                  <tr>

                    <td
                      colSpan="6"
                      className="empty"
                    >
                      No projects found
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

export default Projects;
