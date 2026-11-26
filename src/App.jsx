
import React, { useState, useEffect, useCallback } from "react";
import { onAuthStateChanged, reload, signOut } from "firebase/auth";

import Chatbot from "./Chatbot";
import Login from "./Login";
import { auth } from "./firebase";

import useSensorData from "./hooks/useSensorData";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import AlertBanner from "./components/AlertBanner";

import GasCard from "./components/sensors/GasCard";
import TempCard from "./components/sensors/TempCard";
import HumidityCard from "./components/sensors/HumidityCard";
import BatteryCard from "./components/sensors/BatteryCard";

import SensorGraphs from "./components/SensorGraphs";
import CameraFeed from "./components/CameraFeed";
import ConnectionStatus from "./components/ConnectionStatus";

import GasPage from "./components/pages/GasPage";
import ClimatePage from "./components/pages/ClimatePage";
import CameraPage from "./components/pages/CameraPage";
import BatteryPage from "./components/pages/BatteryPage";
import GraphsPage from "./components/pages/GraphsPage";

// ==========================================
// HELPER FUNCTIONS
// ==========================================

function getNumber(value, fallback = 0) {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
}

function getInitials(name) {
  return (name || "User")
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

// ==========================================
// PROFILE PAGE
// ==========================================

function ProfilePage() {
  const user = auth.currentUser;

  if (!user) {
    return (
      <div className="card" style={{ padding: "30px" }}>
        <h2>My Profile</h2>
        <p>Please sign in to view your profile.</p>
      </div>
    );
  }

  const name =
    user.displayName ||
    user.email?.split("@")[0] ||
    "Mine Rover User";

  const initials = getInitials(name);

  const joinedDate = user.metadata?.creationTime
    ? new Date(user.metadata.creationTime).toLocaleDateString(
        "en-IN",
        {
          day: "numeric",
          month: "long",
          year: "numeric",
        }
      )
    : "Not available";

  const accountType =
    user.providerData?.[0]?.providerId === "google.com"
      ? "Google Account"
      : "Email Account";

  const profileStyles = {
    page: {
      width: "100%",
      maxWidth: "1100px",
      margin: "0 auto",
      padding: "10px 0",
      color: "var(--primary-text)",
      boxSizing: "border-box",
    },

    card: {
      background: "var(--card-bg, #15151c)",
      border: "1px solid var(--border-color, #292932)",
      borderRadius: "18px",
      overflow: "hidden",
      marginBottom: "22px",
    },

    cover: {
      minHeight: "150px",
      background:
        "linear-gradient(120deg, #25202f, #30213d, #171b2c)",
      display: "flex",
      alignItems: "flex-end",
      padding: "24px",
      boxSizing: "border-box",
    },

    coverText: {
      color: "#c4b5fd",
      fontSize: "11px",
      letterSpacing: "2px",
      fontWeight: 600,
    },

    userSection: {
      display: "flex",
      alignItems: "center",
      gap: "22px",
      padding: "0 30px",
      marginTop: "-42px",
      position: "relative",
      flexWrap: "wrap",
    },

    avatar: {
      width: "90px",
      height: "90px",
      flexShrink: 0,
      borderRadius: "50%",
      border: "5px solid var(--card-bg, #15151c)",
      background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "30px",
      fontWeight: 700,
      color: "#fff",
      overflow: "hidden",
      boxSizing: "border-box",
    },

    avatarImage: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },

    userInfo: {
      paddingTop: "42px",
      minWidth: 0,
    },

    name: {
      fontSize: "22px",
      fontWeight: 700,
      margin: "0 0 6px",
      overflowWrap: "anywhere",
    },

    email: {
      fontSize: "14px",
      color: "var(--muted-text, #a1a1aa)",
      margin: 0,
      overflowWrap: "anywhere",
    },

    tags: {
      display: "flex",
      flexWrap: "wrap",
      gap: "8px",
      marginTop: "12px",
    },

    tag: {
      fontSize: "11px",
      color: "#c4b5fd",
      background: "rgba(139,92,246,0.12)",
      padding: "6px 10px",
      borderRadius: "20px",
    },

    divider: {
      height: "1px",
      background: "var(--border-color, #292932)",
      margin: "28px 30px",
    },

    details: {
      padding: "0 30px 30px",
    },

    sectionTitle: {
      fontSize: "16px",
      fontWeight: 600,
      margin: "0 0 22px",
    },

    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      gap: "24px",
    },

    infoItem: {
      display: "flex",
      flexDirection: "column",
      gap: "8px",
      minWidth: 0,
    },

    label: {
      color: "var(--muted-text, #858591)",
      fontSize: "12px",
    },

    value: {
      color: "var(--primary-text, #e4e4e7)",
      fontSize: "14px",
      overflowWrap: "anywhere",
    },

    projectCard: {
      display: "flex",
      flexWrap: "wrap",
      gap: "20px",
      padding: "26px",
      background: "var(--card-bg, #15151c)",
      border: "1px solid var(--border-color, #292932)",
      borderRadius: "18px",
      marginBottom: "22px",
      boxSizing: "border-box",
    },

    projectIcon: {
      width: "50px",
      height: "50px",
      flexShrink: 0,
      borderRadius: "14px",
      background: "rgba(139,92,246,0.15)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "25px",
    },

    projectTitle: {
      fontSize: "16px",
      fontWeight: 600,
      margin: "0 0 10px",
    },

    projectDescription: {
      color: "var(--muted-text, #a1a1aa)",
      fontSize: "13px",
      lineHeight: 1.7,
      margin: 0,
    },

    features: {
      display: "flex",
      flexWrap: "wrap",
      gap: "8px",
      marginTop: "16px",
    },

    feature: {
      fontSize: "11px",
      color: "#67e8f9",
      background: "rgba(6,182,212,0.1)",
      border: "1px solid rgba(6,182,212,0.15)",
      padding: "7px 10px",
      borderRadius: "8px",
    },
  };

  const Info = ({ label, value, verified }) => (
    <div style={profileStyles.infoItem}>
      <span style={profileStyles.label}>{label}</span>

      <span
        style={{
          ...profileStyles.value,
          color: verified ? "#4ade80" : undefined,
        }}
      >
        {value}
      </span>
    </div>
  );

  return (
    <div style={profileStyles.page}>

      {/* PROFILE HEADING */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
          marginBottom: "28px",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "28px",
              fontWeight: 700,
              margin: "0 0 8px",
            }}
          >
            My Profile
          </h1>

          <p
            style={{
              color: "var(--muted-text, #a1a1aa)",
              fontSize: "14px",
              margin: 0,
            }}
          >
            Your account and personal information
          </p>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "10px 14px",
            borderRadius: "30px",
            background: "rgba(34,197,94,0.1)",
            color: "#4ade80",
            fontSize: "12px",
            border: "1px solid rgba(34,197,94,0.2)",
          }}
        >
          <span
            style={{
              width: "7px",
              height: "7px",
              borderRadius: "50%",
              background: "#4ade80",
            }}
          />

          Active Account
        </div>
      </div>

      {/* USER PROFILE CARD */}

      <div style={profileStyles.card}>
        <div style={profileStyles.cover}>
          <span style={profileStyles.coverText}>
            MINE ROVER / USER PROFILE
          </span>
        </div>

        <div style={profileStyles.userSection}>
          <div style={profileStyles.avatar}>
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt="Profile"
                style={profileStyles.avatarImage}
              />
            ) : (
              initials
            )}
          </div>

          <div style={profileStyles.userInfo}>
            <h2 style={profileStyles.name}>{name}</h2>

            <p style={profileStyles.email}>
              {user.email || "No email available"}
            </p>

            <div style={profileStyles.tags}>
              <span style={profileStyles.tag}>Registered User</span>
              <span style={profileStyles.tag}>Mine Rover</span>
            </div>
          </div>
        </div>

        <div style={profileStyles.divider} />

        <div style={profileStyles.details}>
          <h3 style={profileStyles.sectionTitle}>
            Personal Information
          </h3>

          <div style={profileStyles.grid}>
            <Info label="Full Name" value={name} />

            <Info
              label="Email Address"
              value={user.email || "Not available"}
            />

            <Info label="Account Type" value={accountType} />

            <Info
              label="Email Verification"
              value={user.emailVerified ? "Verified" : "Not verified"}
              verified={user.emailVerified}
            />

            <Info label="Member Since" value={joinedDate} />

            <Info label="User ID" value={user.uid} />
          </div>
        </div>
      </div>

      {/* ABOUT MINE ROVER */}

      <div style={profileStyles.projectCard}>
        <div style={profileStyles.projectIcon}>
          🤖
        </div>

        <div style={{ minWidth: 0, flex: 1 }}>
          <h3 style={profileStyles.projectTitle}>
            About Mine Rover
          </h3>

          <p style={profileStyles.projectDescription}>
            Mine Rover is an intelligent mine monitoring rover
            designed to improve safety through real-time
            environmental monitoring.
          </p>

          <div style={profileStyles.features}>
            <span style={profileStyles.feature}>Gas Monitoring</span>
            <span style={profileStyles.feature}>Temperature</span>
            <span style={profileStyles.feature}>Humidity</span>
            <span style={profileStyles.feature}>Live Camera</span>
          </div>
        </div>
      </div>

    </div>
  );
}

// ==========================================
// DASHBOARD OVERVIEW
// ==========================================

function DashboardView({ data }) {
  const gas = getNumber(data.gas);
  const temp = getNumber(data.temp);
  const humidity = getNumber(data.humidity);
  const battery = getNumber(data.battery);
  const voltage = getNumber(data.voltage);

  return (
    <>
      {/* SENSOR READINGS */}

      <section>
        <p className="section-title">Sensor Readings</p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "14px",
          }}
        >
          <GasCard value={data.gas} isDemo={data.isDemo} />

          <TempCard value={data.temp} isDemo={data.isDemo} />

          <HumidityCard value={data.humidity} isDemo={data.isDemo} />

          <BatteryCard
            battery={data.battery}
            voltage={data.voltage}
            isDemo={data.isDemo}
          />
        </div>
      </section>

      {/* CAMERA AND CONNECTIVITY */}

      <section>
        <p className="section-title">
          Camera &amp; Connectivity
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "14px",
          }}
        >
          <CameraFeed esp32Connected={data.esp32Connected} />

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              minWidth: 0,
            }}
          >
            <ConnectionStatus
              esp32Connected={data.esp32Connected}
              loraConnected={data.loraConnected}
              isDemo={data.isDemo}
            />

            {/* LIVE SUMMARY */}

            <div
              className="card"
              style={{
                padding: "18px 20px",
                flex: 1,
              }}
            >
              <p
                className="section-title"
                style={{ marginBottom: "12px" }}
              >
                Live Summary
              </p>

              {[
                {
                  label: "Gas",
                  value: `${Math.round(gas)} ppm`,
                  color: "#06b6d4",
                },
                {
                  label: "Temperature",
                  value: `${temp.toFixed(1)} °C`,
                  color: "#f97316",
                },
                {
                  label: "Humidity",
                  value: `${humidity.toFixed(1)} %`,
                  color: "#8b5cf6",
                },
                {
                  label: "Battery",
                  value: `${battery.toFixed(0)}% · ${voltage.toFixed(2)}V`,
                  color: "#10b981",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "10px",
                    padding: "8px 0",
                    borderBottom: "1px solid var(--border-color)",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.78rem",
                      color: "var(--muted-text)",
                    }}
                  >
                    {item.label}
                  </span>

                  <span
                    style={{
                      fontSize: "0.82rem",
                      fontWeight: 600,
                      fontFamily: "JetBrains Mono, monospace",
                      color: item.color,
                      textAlign: "right",
                    }}
                  >
                    {item.value}
                  </span>
                </div>
              ))}

              <p
                style={{
                  fontSize: "0.62rem",
                  color: "var(--muted-text)",
                  marginTop: "10px",
                }}
              >
                <span className="dot-live">●</span> Updates every 2 seconds
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SENSOR GRAPHS */}

      <SensorGraphs history={data.history} />
    </>
  );
}

// ==========================================
// PAGE NAVIGATION
// ==========================================

function PageRouter({ activeNav, data }) {
  switch (activeNav) {
    case "gas":
      return <GasPage data={data} />;

    case "climate":
      return <ClimatePage data={data} />;

    case "camera":
      return <CameraPage data={data} />;

    case "battery":
      return <BatteryPage data={data} />;

    case "graphs":
      return <GraphsPage data={data} />;

    case "profile":
      return <ProfilePage />;

    default:
      return <DashboardView data={data} />;
  }
}

// ==========================================
// MAIN APP
// ==========================================

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [activeNav, setActiveNav] = useState("dashboard");

  // ========================================
  // DARK / LIGHT MODE
  // ========================================

  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem("mineRoverTheme") === "dark";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const theme = darkMode ? "dark" : "light";

    document.documentElement.dataset.theme = theme;

    try {
      localStorage.setItem("mineRoverTheme", theme);
    } catch (error) {
      console.warn("Could not save theme preference:", error);
    }
  }, [darkMode]);

  const toggleDarkMode = useCallback(() => {
    setDarkMode((previous) => !previous);
  }, []);

  // ========================================
  // SENSOR DATA
  // ========================================

  const data = useSensorData(2000);

  // ========================================
  // LOGIN SUCCESS
  // ========================================

  const handleLoginSuccess = useCallback((user) => {
    if (user) {
      setIsLoggedIn(true);
      setAuthLoading(false);
    }
  }, []);

  // ========================================
  // FIREBASE AUTHENTICATION
  // ========================================

  useEffect(() => {
    let active = true;

    const unsubscribe = onAuthStateChanged(
      auth,
      async (user) => {
        if (!active) return;

        if (!user) {
          setIsLoggedIn(false);
          setAuthLoading(false);
          return;
        }

        try {
          await reload(user);

          if (!active) return;

          if (user.emailVerified) {
            setIsLoggedIn(true);
          } else {
            await signOut(auth);

            if (active) {
              setIsLoggedIn(false);
            }
          }
        } catch (error) {
          console.error("Authentication check failed:", error);

          if (active) {
            setIsLoggedIn(false);
          }
        } finally {
          if (active) {
            setAuthLoading(false);
          }
        }
      }
    );

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  // ========================================
  // AUTHENTICATION LOADING
  // ========================================

  if (authLoading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "var(--app-bg)",
          color: "var(--primary-text)",
          fontFamily: "Arial, sans-serif",
        }}
      >
        Checking login...
      </div>
    );
  }

  // ========================================
  // LOGIN SCREEN
  // ========================================

  if (!isLoggedIn) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  // ========================================
  // MAIN MINE ROVER DASHBOARD
  // ========================================

  return (
    <div
      className={`mine-rover-app ${
        darkMode ? "dark-mode" : "light-mode"
      }`}
    >
      {/* SIDEBAR */}

      <Sidebar
        active={activeNav}
        onSelect={setActiveNav}
      />

      <div className="dashboard-content">

        {/* HEADER */}

        <Header
          lastUpdated={data.lastUpdated}
          isDemo={data.isDemo}
          darkMode={darkMode}
          onToggleDarkMode={toggleDarkMode}
        />

        {/* PROFILE BUTTON */}

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            padding: "12px 24px 0",
          }}
        >
          <button
            type="button"
            onClick={() =>
              setActiveNav((current) =>
                current === "profile" ? "dashboard" : "profile"
              )
            }
            style={{
              display: "flex",
              alignItems: "center",
              gap: "9px",
              padding: "10px 16px",
              borderRadius: "10px",
              border: "1px solid var(--border-color)",
              background:
                activeNav === "profile"
                  ? "rgba(139,92,246,0.15)"
                  : "var(--card-bg)",
              color:
                activeNav === "profile"
                  ? "#a78bfa"
                  : "var(--primary-text)",
              cursor: "pointer",
              fontSize: "13px",
              fontWeight: 600,
            }}
          >
            <span
              style={{
                width: "26px",
                height: "26px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontSize: "11px",
                flexShrink: 0,
              }}
            >
              {getInitials(
                auth.currentUser?.displayName ||
                auth.currentUser?.email?.split("@")[0] ||
                "User"
              )}
            </span>

            {activeNav === "profile"
              ? "Back to Dashboard"
              : "My Profile"}
          </button>
        </div>

        {/* MAIN CONTENT */}

        <main className="dashboard-main">

          {/* ALERTS */}

          {activeNav !== "profile" && (
            <AlertBanner
              gas={data.gas}
              temp={data.temp}
              humidity={data.humidity}
            />
          )}

          {/* PAGE ROUTER */}

          <PageRouter
            activeNav={activeNav}
            data={data}
          />

          {/* FOOTER */}

          <footer className="dashboard-footer">
            MINE ROVER – Smart Mine Monitoring System
            &nbsp;·&nbsp; v1.0 &nbsp;·&nbsp;

            <span
              style={{
                color: "#d4a84b",
                opacity: 0.7,
              }}
            >
              {data.isDemo ? "Demo data active" : "Live data active"}
            </span>
          </footer>

        </main>
      </div>

      {/* CHATBOT */}

      <Chatbot />

    </div>
  );
}
