import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const Settings = () => {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ flex: 1, background: "#f1f5f9", minHeight: "100vh" }}>
        <Navbar />

        <div style={{ padding: "40px" }}>
          <h1>Settings</h1>

          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "10px",
              marginTop: "20px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          >
            <p>Profile Settings</p>
            <p>Change Password</p>
            <p>Notification Preferences</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;