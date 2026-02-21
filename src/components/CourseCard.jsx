import React from "react";
import { useNavigate } from "react-router-dom";

const CourseCard = ({ id, title, instructor }) => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        background: "#ffffff",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        width: "250px",
      }}
    >
      <h3>{title}</h3>
      <p style={{ color: "gray" }}>Instructor: {instructor}</p>

      <button
        style={{
          marginTop: "10px",
          padding: "8px 12px",
          background: "#2563eb",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
        onClick={() => navigate(`/course/${id}`)}
      >
        View Course
      </button>
    </div>
  );
};

export default CourseCard;