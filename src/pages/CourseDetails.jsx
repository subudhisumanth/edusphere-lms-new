import React from "react";
import { useParams } from "react-router-dom";

const CourseDetails = () => {
  const { id } = useParams();

  const courses = {
    1: { title: "Data Structures", content: "Stacks, Queues, Trees, Graphs..." },
    2: { title: "Operating Systems", content: "Processes, Threads, Scheduling..." },
    3: { title: "DBMS", content: "SQL, ER Models, Normalization..." },
    4: { title: "Computer Networks", content: "OSI Model, TCP/IP..." },
    5: { title: "Software Engineering", content: "SDLC, Agile, Scrum..." },
    6: { title: "Machine Learning", content: "Regression, Classification..." },
  };

  const course = courses[id];

  return (
    <div style={{ padding: "40px" }}>
      <h1>{course?.title}</h1>
      <p style={{ marginTop: "20px" }}>{course?.content}</p>
    </div>
  );
};

export default CourseDetails;