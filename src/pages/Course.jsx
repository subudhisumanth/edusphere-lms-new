import React from "react";
import { useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const courseData = [
  {
    id: "1",
    title: "React for Beginners",
    instructor: "John Doe",
    description: "Learn React fundamentals including components, hooks, and routing.",
    department: "BTech CSE"
  },
  {
    id: "2",
    title: "Advanced JavaScript",
    instructor: "Jane Smith",
    description: "Deep dive into ES6+, closures, async/await and design patterns.",
    department: "BTech CSE"
  },
  {
    id: "3",
    title: "UI/UX Design Basics",
    instructor: "David Lee",
    description: "Learn design principles, wireframing and prototyping.",
    department: "BTech CSE"
  }
];

const Course = () => {
  const { id } = useParams();
  const course = courseData.find((c) => c.id === id);

  if (!course) return <h2>Course Not Found</h2>;

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ flex: 1 }}>
        <Navbar />

        <div style={{ padding: "30px" }}>
          <h1>{course.title}</h1>
          <p><strong>Instructor:</strong> {course.instructor}</p>
          <p><strong>Department:</strong> {course.department}</p>
          <p style={{ marginTop: "15px" }}>{course.description}</p>
        </div>
      </div>
    </div>
  );
};

export default Course;