import { useState } from "react";
import { Link } from "react-router-dom";


function ForgotPassword(){

    const [email,setEmail]= useState("")
    const handleReset = (e) => {
        e.preventDefault();

        alert(`Password reset link sent to ${email}`);
    };
    return (
    <div>
      <h2>Forgot Password?</h2>

      <p>Enter your email to reset your password.</p>

      <form onSubmit={handleReset}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">
          Reset Password
        </button>
      </form>

      <Link to="/auth/login">Back to Login</Link>
    </div>
  );

}

export default ForgotPassword