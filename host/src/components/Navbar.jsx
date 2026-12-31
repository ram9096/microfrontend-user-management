import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/authSlice.js";
import { Link } from "react-router-dom";
function Navbar() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    window.location.href = "/auth";
  };
  const linkStyle = {
    color: "white",
    textDecoration: "none",
    fontSize: "16px"

  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 30px",
        background: "#222",
        color: "white",
      }}
    >
      <h2>My Application</h2>
      <div
        style={{
          display: "flex",
          gap: "25px",
        }}
      >
        <Link to="/dashboard" style={linkStyle}>
          Dashboard
        </Link>

        <Link to="/profile" style={linkStyle}>
          Profile
        </Link>

        <Link to="/settings" style={linkStyle}>
          Settings
        </Link>
      </div>
      <div>
        <span style={{ marginRight: "20px" }}>
          Welcome, {user?.name || "Guest"}
        </span>

        {user && <button onClick={handleLogout}>Logout</button>}
      </div>
    </nav>
  );
}



export default Navbar
