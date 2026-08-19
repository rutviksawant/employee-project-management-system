import React, { useEffect, useState } from "react";

const API = "http://localhost:8080/api/employees";

const emptyForm = {
  name: "",
  email: "",
  department: "",
  designation: "",
  phone: "",
};

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      const response = await fetch(API);

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const data = await response.json();

      setEmployees(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("LOAD EMPLOYEES ERROR:", error);
      alert("Could not load employees: " + error.message);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Sending employee:", form);

    try {
      const url = editingId
        ? `${API}/${editingId}`
        : API;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const responseText = await response.text();

      console.log("STATUS:", response.status);
      console.log("SERVER RESPONSE:", responseText);

      if (!response.ok) {
        throw new Error(
          `HTTP ${response.status}: ${responseText || "No error message from server"}`
        );
      }

      alert(
        editingId
          ? "Employee updated successfully!"
          : "Employee added successfully!"
      );

      setForm(emptyForm);
      setEditingId(null);

      await loadEmployees();

    } catch (error) {
      console.error("SAVE EMPLOYEE ERROR:", error);

      alert(
        "Could not save employee.\n\n" +
        error.message
      );
    }
  };

  const editEmployee = (employee) => {
    setEditingId(employee.id);

    setForm({
      name: employee.name || "",
      email: employee.email || "",
      department: employee.department || "",
      designation: employee.designation || "",
      phone: employee.phone || "",
    });
  };

  const deleteEmployee = async (id) => {
    if (!window.confirm("Delete this employee?")) {
      return;
    }

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const text = await response.text();

        throw new Error(
          `HTTP ${response.status}: ${text}`
        );
      }

      alert("Employee deleted successfully!");

      loadEmployees();

    } catch (error) {
      console.error("DELETE ERROR:", error);

      alert(
        "Could not delete employee.\n\n" +
        error.message
      );
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const filteredEmployees = employees.filter((employee) =>
    employee.name
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="page">

      <div className="page-header">
        <div>
          <h1>Employees</h1>
          <p>Manage employees in the organization</p>
        </div>
      </div>

      <div className="module-layout">

        {/* ADD EMPLOYEE */}

        <div className="form-card">

          <h2>
            {editingId
              ? "Edit Employee"
              : "Add Employee"}
          </h2>

          <form onSubmit={handleSubmit}>

            <input
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              name="department"
              placeholder="Department"
              value={form.department}
              onChange={handleChange}
            />

            <input
              name="designation"
              placeholder="Designation"
              value={form.designation}
              onChange={handleChange}
            />

            <input
              name="phone"
              placeholder="Phone"
              value={form.phone}
              onChange={handleChange}
            />

            <button
              className="primary-btn"
              type="submit"
            >
              {editingId
                ? "Update Employee"
                : "Add Employee"}
            </button>

            {editingId && (
              <button
                className="secondary-btn"
                type="button"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}

          </form>

        </div>


        {/* EMPLOYEE LIST */}

        <div className="table-card">

          <div className="table-header">

            <div>
              <h2>Employee List</h2>

              <p>
                {filteredEmployees.length} record(s)
              </p>
            </div>

            <input
              className="search-input"
              placeholder="Search employees..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>


          <div className="table-wrapper">

            <table>

              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Designation</th>
                  <th>Phone</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {filteredEmployees.map((employee) => (

                  <tr key={employee.id}>

                    <td>{employee.id}</td>

                    <td>
                      <strong>
                        {employee.name}
                      </strong>
                    </td>

                    <td>{employee.email}</td>

                    <td>
                      {employee.department || "—"}
                    </td>

                    <td>
                      {employee.designation || "—"}
                    </td>

                    <td>
                      {employee.phone || "—"}
                    </td>

                    <td className="actions">

                      <button
                        className="edit-btn"
                        onClick={() =>
                          editEmployee(employee)
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() =>
                          deleteEmployee(employee.id)
                        }
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))}

                {filteredEmployees.length === 0 && (

                  <tr>
                    <td
                      colSpan="7"
                      className="empty"
                    >
                      No employees found.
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

export default Employees;