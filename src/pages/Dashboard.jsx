import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import CourseCard from "../components/CourseCard";

const Dashboard = () => {
  const navigate = useNavigate();

  // 🔒 Protect Dashboard (Check Login)
  useEffect(() => {
    const isAuth = localStorage.getItem("isAuth");
    if (!isAuth) {
      navigate("/");
    }
  }, [navigate]);

  // 🚪 Logout Function
  const handleLogout = () => {
    localStorage.removeItem("isAuth");
    navigate("/");
  };

  const courses = [
    { id: 1, title: "Data Structures", instructor: "Dr. Sharma" },
    { id: 2, title: "Operating Systems", instructor: "Prof. Rao" },
    { id: 3, title: "DBMS", instructor: "Dr. Mehta" },
    { id: 4, title: "Computer Networks", instructor: "Prof. Verma" },
    { id: 5, title: "Software Engineering", instructor: "Dr. Singh" },
    { id: 6, title: "Machine Learning", instructor: "Prof. Kumar" },
  ];

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ flex: 1, background: "#f1f5f9", minHeight: "100vh" }}>
        <Navbar />

        <div style={{ padding: "40px" }}>
          {/* 🔴 Logout Button */}
          <div style={{ textAlign: "right", marginBottom: "20px" }}>
            <button
              onClick={handleLogout}
              style={{
                padding: "8px 18px",
                background: "red",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Logout
            </button>
          </div>

          <h1 style={{ marginBottom: "30px" }}>My Courses</h1>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
              gap: "25px",
            }}
          >
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                id={course.id}
                title={course.title}
                instructor={course.instructor}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;