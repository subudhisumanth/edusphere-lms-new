import React from "react";

const Navbar = () => {
  return (
    <div
      style={{
        height: "60px",
        background: "#ffffff",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        display: "flex",
        alignItems: "center",
        padding: "0 20px",
      }}
    >
      <h3>Welcome to LMS</h3>
    </div>
  );
};

export default Navbar;