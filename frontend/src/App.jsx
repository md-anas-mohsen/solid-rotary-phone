// src/App.js
import { useState } from "react";
import EmployeeView from "./components/EmployeeView";
import ManagerView from "./components/ManagerView";

function App() {
  const [user, setUser] = useState(null);

  const handleLoginAs = (role) => {
    const mockUser = role === "Employee" ? "emp1" : "mgr1";
    setUser({ id: mockUser, role });
  };

  if (!user) {
    return (
      <div className="container mt-5 text-center">
        <h2>Leave Request Workflow</h2>
        <p className="mt-4">
          <button
            className="btn btn-primary me-3"
            onClick={() => handleLoginAs("Employee")}
          >
            Login as Employee
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => handleLoginAs("Manager")}
          >
            Login as Manager
          </button>
        </p>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>{user.role} Dashboard</h1>
        <button
          className="btn btn-outline-secondary"
          onClick={() => setUser(null)}
        >
          Logout
        </button>
      </div>

      {user.role === "Employee" ? (
        <EmployeeView userId={user.id} />
      ) : (
        <ManagerView userId={user.id} />
      )}
    </div>
  );
}

export default App;
