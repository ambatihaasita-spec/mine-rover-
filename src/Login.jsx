import React, { useState } from "react";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setMessage("Please enter your email and password.");
      return;
    }

    setMessage(
      "Login interface is ready. Authentication needs to be connected."
    );
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="rover-icon">🚀</div>

        <h1>MINE ROVER</h1>

        <p className="subtitle">
          Smart Underground Mining & Rescue System
        </p>

        <h2>Welcome Back!</h2>
        <p className="login-description">
          Sign in to access your Mine Rover dashboard.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">LOGIN</button>
        </form>

        {message && (
          <p className="login-message">{message}</p>
        )}

        <p className="footer-text">
          Mine Rover | Safety Through Innovation
        </p>

      </div>
    </div>
  );
}

export default Login;
