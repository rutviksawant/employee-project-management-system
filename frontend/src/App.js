import React, { useEffect, useState } from "react";
import "./App.css";

import Login from "./Login";
import Employees from "./Employees";
import Projects from "./Projects";
import Tasks from "./Tasks";
import Assignments from "./Assignments";

const API = "http://localhost:8080";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  const [page, setPage] = useState("dashboard");

  const [dashboard, setDashboard] = useState({
    totalEmployees: 0,
    totalProjects: 0,
    totalAssignments: 0,
    totalTasks: 0,
  });

  useEffect(() => {
    if (isLoggedIn && page === "dashboard") {
      loadDashboard();
    }
  }, [isLoggedIn, page]);

  const loadDashboard = async () => {
    try {
      const response = await fetch(`${API}/api/dashboard`);

      if (!response.ok) {
        throw new Error("Dashboard API failed");
      }

      const data = await response.json();

      setDashboard(data);
    } catch (error) {
      console.error("Dashboard error:", error);
    }
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setPage("dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");

    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  const navItems = [
    ["dashboard", "Dashboard"],
    ["employees", "Employees"],
    ["projects", "Projects"],
    ["tasks", "Tasks"],
    ["assignments", "Assignments"],
  ];

  return (
    <div className="app">

      <aside className="sidebar">

        <h2>Employee MS</h2>

        <nav>
          {navItems.map(([key, label]) => (
            <button
              key={key}
              className={`nav-item ${
                page === key ? "active" : ""
              }`}
              onClick={() => setPage(key)}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">

          <div className="logged-user">
            {localStorage.getItem("userEmail")}
          </div>

          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      </aside>

      <main className="main-content">

        {page === "dashboard" && (
          <Dashboard dashboard={dashboard} />
        )}

        {page === "employees" && (
          <Employees />
        )}

        {page === "projects" && (
          <Projects />
        )}

        {page === "tasks" && (
          <Tasks />
        )}

        {page === "assignments" && (
          <Assignments />
        )}

      </main>

    </div>
  );
}


function Dashboard({ dashboard }) {
  return (
    <>
      <header className="topbar">

        <div>
          <h1>Dashboard</h1>

          <p>
            Employee & Project Management System
          </p>
        </div>

      </header>

      <section className="cards">

        <div className="card">
          <span>Employees</span>
          <h2>{dashboard.totalEmployees}</h2>
          <p>Total employees</p>
        </div>

        <div className="card">
          <span>Projects</span>
          <h2>{dashboard.totalProjects}</h2>
          <p>Total projects</p>
        </div>

        <div className="card">
          <span>Assignments</span>
          <h2>{dashboard.totalAssignments}</h2>
          <p>Employee assignments</p>
        </div>

        <div className="card">
          <span>Tasks</span>
          <h2>{dashboard.totalTasks}</h2>
          <p>Total tasks</p>
        </div>

      </section>

      <section className="welcome-box">

        <h2>
          Welcome to Employee Management System
        </h2>

        <p>
          Manage employees, projects, assignments
          and tasks from one place.
        </p>

      </section>
    </>
  );
}

export default App;