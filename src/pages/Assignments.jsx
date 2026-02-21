import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const Assignments = () => {
  const assignments = [
    { course: "Data Structures", title: "Linked List Implementation", due: "10 Feb" },
    { course: "Operating Systems", title: "Process Scheduling Report", due: "15 Feb" },
    { course: "DBMS", title: "SQL Queries Practice", due: "18 Feb" },
  ];

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ flex: 1, background: "#f1f5f9", minHeight: "100vh" }}>
        <Navbar />

        <div style={{ padding: "40px" }}>
          <h1 style={{ marginBottom: "30px" }}>Assignments</h1>

          {assignments.map((a, index) => (
            <div
              key={index}
              style={{
                background: "white",
                padding: "20px",
                borderRadius: "10px",
                marginBottom: "20px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              }}
            >
              <h3>{a.title}</h3>
              <p>Course: {a.course}</p>
              <p>Due Date: {a.due}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Assignments;