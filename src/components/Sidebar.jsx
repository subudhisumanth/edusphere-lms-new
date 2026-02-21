import React from "react";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        width: "240px",
        height: "100vh",
        backgroundColor: "#1e293b",
        color: "white",
        padding: "20px",
      }}
    >
      <h2 style={{ marginBottom: "40px" }}>EduSphere</h2>

      <ul style={{ listStyle: "none", padding: 0 }}>
        <li
          style={{ marginBottom: "20px", cursor: "pointer" }}
          onClick={() => navigate("/dashboard")}
        >
          Dashboard
        </li>

        <li
          style={{ marginBottom: "20px", cursor: "pointer" }}
          onClick={() => navigate("/assignments")}
        >
          Assignments
        </li>

        <li
          style={{ marginBottom: "20px", cursor: "pointer" }}
          onClick={() => navigate("/settings")}
        >
          Settings
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;