import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:8080/api/employees";

function EmployeePage() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    designation: "",
    phone: "",
  });

  const loadEmployees = async (searchValue = "") => {
    try {
      const response = await axios.get(API_URL, {
        params: searchValue ? { search: searchValue } : {},
      });

      setEmployees(response.data);
    } catch (error) {
      console.error("Error loading employees:", error);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, form);
        alert("Employee updated successfully");
      } else {
        await axios.post(API_URL, form);
        alert("Employee added successfully");
      }

      setForm({
        name: "",
        email: "",
        department: "",
        designation: "",
        phone: "",
      });

      setEditingId(null);
      loadEmployees(search);
    } catch (error) {
      console.error("Error saving employee:", error);
      alert("Unable to save employee");
    }
  };

  const handleEdit = (employee) => {
    setEditingId(employee.id);

    setForm({
      name: employee.name || "",
      email: employee.email || "",
      department: employee.department || "",
      designation: employee.designation || "",
      phone: employee.phone || "",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/${id}`);

      alert("Employee deleted successfully");

      loadEmployees(search);
    } catch (error) {
      console.error("Error deleting employee:", error);
      alert("Unable to delete employee");
    }
  };

  const handleSearch = (e) => {
    const value = e.target.value;

    setSearch(value);
    loadEmployees(value);
  };

  const cancelEdit = () => {
    setEditingId(null);

    setForm({
      name: "",
      email: "",
      department: "",
      designation: "",
      phone: "",
    });
  };

  return (
    <div className="page">

      <div className="page-header">
        <div>
          <h1>Employees</h1>
          <p>Manage employees in the organization</p>
        </div>
      </div>

      <div className="employee-layout">

        {/* Form */}

        <div className="form-card">

          <h2>
            {editingId ? "Edit Employee" : "Add Employee"}
          </h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="department"
              placeholder="Department"
              value={form.department}
              onChange={handleChange}
            />

            <input
              type="text"
              name="designation"
              placeholder="Designation"
              value={form.designation}
              onChange={handleChange}
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone"
              value={form.phone}
              onChange={handleChange}
            />

            <button className="primary-button" type="submit">
              {editingId ? "Update Employee" : "Add Employee"}
            </button>

            {editingId && (
              <button
                type="button"
                className="cancel-button"
                onClick={cancelEdit}
              >
                Cancel
              </button>
            )}

          </form>
        </div>

        {/* Employee List */}

        <div className="list-card">

          <div className="list-header">
            <h2>Employee List</h2>

            <input
              className="search-input"
              type="text"
              placeholder="Search employee..."
              value={search}
              onChange={handleSearch}
            />
          </div>

          <div className="table-container">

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

                {employees.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="empty">
                      No employees found
                    </td>
                  </tr>
                ) : (
                  employees.map((employee) => (
                    <tr key={employee.id}>

                      <td>{employee.id}</td>

                      <td>
                        <strong>{employee.name}</strong>
                      </td>

                      <td>{employee.email}</td>

                      <td>{employee.department}</td>

                      <td>{employee.designation}</td>

                      <td>{employee.phone}</td>

                      <td>

                        <button
                          className="edit-button"
                          onClick={() => handleEdit(employee)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-button"
                          onClick={() => handleDelete(employee.id)}
                        >
                          Delete
                        </button>

                      </td>

                    </tr>
                  ))
                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

export default EmployeePage;