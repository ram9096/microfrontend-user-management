import React from "react";
import { Route, Routes ,Navigate} from "react-router-dom";
import Login from "./pages/Login.jsx";
import SignUp from "./pages/SignUp.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";

function AuthApp() {
  return (
    <Routes>
      <Route path="login" element={<Login />} />
      <Route path="signup" element={<SignUp />} />

      <Route path="forgot-password" element={<ForgotPassword />} />
      <Route path="/" element={<Navigate to="login" replace />} />
    </Routes>
  );
}

export default AuthApp;
