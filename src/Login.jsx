
import React, { useState, useEffect } from "react";
import "./Login.css";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  GoogleAuthProvider,
  signInWithRedirect,
  getRedirectResult,
  reload,
  signOut
} from "firebase/auth";

import { auth } from "./firebase";

export default function Login({ onLoginSuccess }) {
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Handle Google login redirect when user returns
  useEffect(() => {
    let mounted = true;

    getRedirectResult(auth)
      .then((result) => {
        if (mounted && result?.user) {
          onLoginSuccess(result.user);
        }
      })
      .catch((error) => {
        if (mounted) {
          setMessage(
            error.code === "auth/unauthorized-domain"
              ? "This website domain is not authorized in Firebase."
              : error.message || "Google sign-in failed."
          );
        }
      })
      .finally(() => {
        if (mounted) {
          setLoading(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, [onLoginSuccess]);

  // Email login and signup
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      if (isSignup) {
        const result = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

        await sendEmailVerification(result.user);
        await signOut(auth);

        setMessage(
          "Account created! Please check your email and verify your account before logging in."
        );

        setIsSignup(false);
        setPassword("");
      } else {
        const result = await signInWithEmailAndPassword(
          auth,
          email,
          password
        );

        await reload(result.user);

        if (!result.user.emailVerified) {
          await signOut(auth);

          setMessage(
            "Please verify your email before accessing your dashboard. Check your inbox."
          );

          return;
        }

        onLoginSuccess(result.user);
      }
    } catch (error) {
      const errors = {
        "auth/email-already-in-use":
          "This email already has an account. Please log in.",

        "auth/invalid-email":
          "Please enter a valid email address.",

        "auth/weak-password":
          "Password must contain at least 6 characters.",

        "auth/invalid-credential":
          "Incorrect email or password.",

        "auth/user-not-found":
          "No account found with this email.",

        "auth/wrong-password":
          "Incorrect password.",

        "auth/unauthorized-domain":
          "This website domain is not authorized in Firebase."
      };

      setMessage(
        errors[error.code] ||
        error.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Google login using redirect instead of popup
  const handleGoogleLogin = async () => {
    setMessage("");
    setLoading(true);

    try {
      const provider = new GoogleAuthProvider();

      provider.setCustomParameters({
        prompt: "select_account"
      });

      await signInWithRedirect(auth, provider);

    } catch (error) {
      setMessage(
        error.code === "auth/unauthorized-domain"
          ? "This website domain is not authorized in Firebase."
          : error.message || "Google sign-in failed."
      );

      setLoading(false);
    }
  };

  // Forgot password
  const handleForgotPassword = async () => {
    if (!email) {
      setMessage("Enter your email address first.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      await sendPasswordResetEmail(auth, email);

      setMessage(
        "Password reset email sent. Check your inbox."
      );
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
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

          <p className="eyebrow">
            SMART MINING TECHNOLOGY
          </p>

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

          <h2>
            {isSignup ? "Create Account" : "Welcome Back!"}
          </h2>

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
                minLength={6}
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
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  disabled={loading}
                >
                  Forgot Password?
                </button>
              </div>
            )}

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading
                ? "Please wait..."
                : isSignup
                ? "Sign Up →"
                : "Login →"}
            </button>

          </form>

          {message && (
            <p
              style={{
                color: "#d97706",
                fontSize: "13px",
                marginTop: "12px",
                textAlign: "center"
              }}
            >
              {message}
            </p>
          )}

          <div className="or-divider">
            <span></span> OR <span></span>
          </div>

          <button
            className="google-button"
            type="button"
            onClick={handleGoogleLogin}
            disabled={loading}
          >
            <b>G</b> Continue with Google
          </button>

          <p className="signup-text">

            {isSignup
              ? "Already have an account?"
              : "Don't have an account?"}

            <button
              type="button"
              onClick={() => {
                setIsSignup(!isSignup);
                setMessage("");
                setPassword("");
              }}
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
