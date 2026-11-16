
import React, { useState } from "react";
import "./Login.css";

export default function Login({ onLoginSuccess }) {
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }

    alert(
      "Login page is ready! Connect authentication to access your dashboard."
    );

    onLoginSuccess();
  };

  return (
    <div className="mine-login">
      <nav className="login-nav">
        <div className="brand">
          <span className="brand-icon">🚜</span>
          <span>Mine <b>Rover</b></span>
        </div>

        <div className="nav-links">
          <span>Explore</span>
          <span>Monitor</span>
          <span>Stay Safe</span>
        </div>
      </nav>

      <main className="login-layout">
        <section className="hero-section">
          <p className="eyebrow">SMART MINING TECHNOLOGY</p>

          <h1>
            Mine <span>Rover</span>
          </h1>

          <h2>
            Smarter Monitoring.<br />
            Safer Mines.
          </h2>

          <p className="hero-description">
            Real-time surveillance and intelligent alerts
            for a safer mining environment.
          </p>

          <div className="rover-illustration">
            <div className="rover-glow"></div>
            <div className="rover-emoji">🤖</div>
            <div className="rover-caption">
              AUTONOMOUS MINE MONITORING
            </div>
          </div>

          <div className="features">
            <div>
              <span>🛡️</span>
              <p>Detect Hazards</p>
            </div>
            <div>
              <span>📊</span>
              <p>Monitor Environment</p>
            </div>
            <div>
              <span>📡</span>
              <p>Stay Connected</p>
            </div>
          </div>
        </section>

        <section className="login-card">
          <div className="card-logo">🚜</div>

          <h2>{isSignup ? "Create Account" : "Welcome Back!"}</h2>

          <p className="card-subtitle">
            {isSignup
              ? "Join the Mine Rover monitoring system"
              : "Login to access your Mine Rover dashboard"}
          </p>

          <form onSubmit={handleSubmit}>
            {isSignup && (
              <input
                type="text"
                placeholder="Full Name"
                className="login-input"
                required
              />
            )}

            <input
              type="email"
              placeholder="Email Address"
              className="login-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="password-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="eye-button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {!isSignup && (
              <div className="forgot-password">
                <a href="#forgot">Forgot Password?</a>
              </div>
            )}

            <button type="submit" className="login-button">
              {isSignup ? "Sign Up →" : "Login →"}
            </button>
          </form>

          <div className="or-divider">
            <span></span> OR <span></span>
          </div>

          <button
            className="google-button"
            type="button"
            onClick={() =>
              alert("Google authentication needs to be configured.")
            }
          >
            <b>G</b> Continue with Google
          </button>

          <p className="signup-text">
            {isSignup
              ? "Already have an account?"
              : "Don't have an account?"}

            <button
              type="button"
              onClick={() => setIsSignup(!isSignup)}
            >
              {isSignup ? "Login" : "Sign Up"}
            </button>
          </p>
        </section>
      </main>

      <footer className="login-footer">
        MINE ROVER © 2026 | SMARTER MINING, SAFER FUTURE
      </footer>
    </div>
  );
}
