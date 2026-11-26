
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
      <div className="card" style={{ padding: 30 }}>
        <h2>My Profile</h2>
        <p>Please sign in to view your profile.</p>
      </div>
    );
  }

  const name =
    user.displayName ||
    user.email?.split("@")[0] ||
    "Mine Rover User";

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

  const card = {
    background: "var(--card-bg, #171720)",
    border: "1px solid var(--border-color, #30303b)",
    borderRadius: 18,
    boxSizing: "border-box",
  };

  const muted = "var(--muted-text, #9999a8)";
  const primary = "var(--primary-text, #f4f4f5)";

  const Info = ({ icon, label, value, verified }) => (
    <div style={{
      display: "flex",
      alignItems: "flex-start",
      gap: 13,
      padding: 17,
      borderRadius: 13,
      background: "var(--app-bg, rgba(128,128,128,0.06))",
      border: "1px solid var(--border-color, #30303b)",
      minWidth: 0,
    }}>
      <div style={{
        width: 38,
        height: 38,
        borderRadius: 11,
        background: "rgba(139,92,246,0.13)",
        color: "#a78bfa",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 17,
        flexShrink: 0,
      }}>
        {icon}
      </div>

      <div style={{ minWidth: 0 }}>
        <div style={{
          fontSize: 11,
          color: muted,
          marginBottom: 7,
          letterSpacing: "0.4px",
        }}>
          {label}
        </div>

        <div style={{
          color: verified ? "#4ade80" : primary,
          fontSize: 13,
          fontWeight: 600,
          overflowWrap: "anywhere",
        }}>
          {value}
        </div>
      </div>
    </div>
  );

  const features = [
    ["◉", "Gas Detection"],
    ["♨", "Temperature"],
    ["◌", "Humidity"],
    ["▣", "Live Camera"],
    ["⌁", "Live Monitoring"],
    ["▥", "Sensor Analytics"],
  ];

  return (
    <div style={{
      width: "100%",
      maxWidth: 1100,
      margin: "0 auto",
      padding: "12px 0 30px",
      color: primary,
      boxSizing: "border-box",
    }}>

      {/* PAGE HEADING */}

      <div style={{
        marginBottom: 25,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 12,
      }}>
        <div>
          <div style={{
            color: "#a78bfa",
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: 2,
            marginBottom: 8,
          }}>
            ACCOUNT SETTINGS
          </div>

          <h1 style={{
            fontSize: 29,
            margin: 0,
            fontWeight: 750,
            letterSpacing: "-0.8px",
          }}>
            My Profile
          </h1>

          <p style={{
            fontSize: 13,
            color: muted,
            margin: "8px 0 0",
          }}>
            Manage your account and view your information.
          </p>
        </div>

        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          border: "1px solid rgba(34,197,94,0.25)",
          background: "rgba(34,197,94,0.08)",
          color: "#4ade80",
          padding: "9px 14px",
          borderRadius: 30,
          fontSize: 12,
          fontWeight: 600,
        }}>
          <span style={{
            width: 7,
            height: 7,
            borderRadius: "50%",
            background: "#4ade80",
          }} />
          Active Account
        </div>
      </div>

      {/* PROFILE HERO */}

      <div style={{
        ...card,
        overflow: "hidden",
        marginBottom: 22,
      }}>

        {/* COVER - ROBOT REMOVED */}

        <div style={{
          minHeight: 175,
          padding: 25,
          boxSizing: "border-box",
          background:
            "radial-gradient(circle at 80% 20%, rgba(139,92,246,0.45), transparent 35%), linear-gradient(115deg, #17152a, #292044 55%, #172b40)",
          position: "relative",
          overflow: "hidden",
        }}>
          <div style={{
            position: "relative",
            zIndex: 1,
            color: "#c4b5fd",
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: 3,
          }}>
            MINE ROVER
          </div>

          <div style={{
            position: "relative",
            zIndex: 1,
            color: "#fff",
            fontSize: 21,
            fontWeight: 700,
            marginTop: 12,
          }}>
            Welcome to your space.
          </div>

          <div style={{
            position: "relative",
            zIndex: 1,
            color: "#c4c0d8",
            fontSize: 12,
            marginTop: 7,
          }}>
            Your profile, your Mine Rover account.
          </div>
        </div>

        {/* USER DETAILS */}

        <div style={{
          padding: "0 28px 26px",
        }}>
          <div style={{
            display: "flex",
            alignItems: "flex-end",
            gap: 18,
            flexWrap: "wrap",
            marginTop: -43,
          }}>

            {/* CIRCULAR ROBOT PROFILE PICTURE */}

            <div style={{
              width: 96,
              height: 96,
              borderRadius: "50%",
              padding: 4,
              background: "linear-gradient(135deg, #a78bfa, #06b6d4)",
              flexShrink: 0,
              boxSizing: "border-box",
              position: "relative",
              zIndex: 2,
            }}>
              <div style={{
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                overflow: "hidden",
                background: "#27213b",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontSize: 29,
                fontWeight: 700,
                border: "4px solid var(--card-bg, #171720)",
                boxSizing: "border-box",
              }}>
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt="Profile"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <span style={{ fontSize: 38 }}>
                    🤖
                  </span>
                )}
              </div>
            </div>

            <div style={{
              paddingBottom: 5,
              minWidth: 0,
              flex: 1,
            }}>
              <h2 style={{
                fontSize: 22,
                fontWeight: 750,
                margin: "0 0 5px",
                overflowWrap: "anywhere",
              }}>
                {name}
              </h2>

              <p style={{
                color: muted,
                fontSize: 13,
                margin: 0,
                overflowWrap: "anywhere",
              }}>
                {user.email || "No email available"}
              </p>
            </div>
          </div>

          {/* PROFILE BADGES */}

          <div style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 9,
            marginTop: 20,
          }}>
            <span style={{
              padding: "7px 12px",
              borderRadius: 20,
              background: "rgba(139,92,246,0.13)",
              color: "#c4b5fd",
              fontSize: 11,
              fontWeight: 600,
            }}>
              ✦ Mine Rover Member
            </span>

            <span style={{
              padding: "7px 12px",
              borderRadius: 20,
              background: user.emailVerified
                ? "rgba(34,197,94,0.10)"
                : "rgba(245,158,11,0.10)",
              color: user.emailVerified ? "#4ade80" : "#fbbf24",
              fontSize: 11,
              fontWeight: 600,
            }}>
              {user.emailVerified
                ? "✓ Verified Email"
                : "! Email Not Verified"}
            </span>
          </div>
        </div>
      </div>

      {/* PERSONAL INFORMATION */}

      <div style={{
        ...card,
        padding: 24,
        marginBottom: 22,
      }}>
        <div style={{
          marginBottom: 21,
          display: "flex",
          alignItems: "center",
          gap: 11,
        }}>
          <div style={{
            width: 38,
            height: 38,
            borderRadius: 11,
            background: "rgba(139,92,246,0.13)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 18,
          }}>
            ◈
          </div>

          <div>
            <h3 style={{
              margin: 0,
              fontSize: 16,
              fontWeight: 700,
            }}>
              Personal Information
            </h3>

            <p style={{
              margin: "4px 0 0",
              fontSize: 11,
              color: muted,
            }}>
              Your registered account details
            </p>
          </div>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 230px), 1fr))",
          gap: 13,
        }}>
          <Info icon="♙" label="FULL NAME" value={name} />

          <Info
            icon="✉"
            label="EMAIL ADDRESS"
            value={user.email || "Not available"}
          />

          <Info
            icon="◈"
            label="ACCOUNT TYPE"
            value={accountType}
          />

          <Info
            icon="✓"
            label="EMAIL VERIFICATION"
            value={user.emailVerified ? "Verified" : "Not verified"}
            verified={user.emailVerified}
          />

          <Info
            icon="▦"
            label="MEMBER SINCE"
            value={joinedDate}
          />

          <Info
            icon="⌘"
            label="USER ID"
            value={user.uid}
          />
        </div>
      </div>

      {/* ABOUT PROJECT */}

      <div style={{
        ...card,
        padding: 25,
        marginBottom: 22,
        background:
          "linear-gradient(120deg, var(--card-bg, #171720), rgba(91,61,145,0.12))",
      }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          marginBottom: 15,
        }}>
          <div style={{
            width: 48,
            height: 48,
            borderRadius: 14,
            background: "rgba(139,92,246,0.16)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 25,
          }}>
            🤖
          </div>

          <div>
            <div style={{
              color: "#a78bfa",
              fontSize: 10,
              letterSpacing: 1.8,
              fontWeight: 700,
              marginBottom: 5,
            }}>
              YOUR PROJECT
            </div>

            <h3 style={{
              fontSize: 17,
              margin: 0,
              fontWeight: 700,
            }}>
              About Mine Rover
            </h3>
          </div>
        </div>

        <p style={{
          fontSize: 13,
          lineHeight: 1.8,
          color: muted,
          margin: "0 0 19px",
        }}>
          Mine Rover is an intelligent mine monitoring rover
          designed to improve safety through real-time
          environmental monitoring, sensor readings and
          remote observation.
        </p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(135px, 1fr))",
          gap: 10,
        }}>
          {features.map(([icon, label]) => (
            <div key={label} style={{
              display: "flex",
              alignItems: "center",
              gap: 9,
              padding: 12,
              borderRadius: 11,
              background: "rgba(139,92,246,0.08)",
              border: "1px solid rgba(139,92,246,0.13)",
              fontSize: 11,
              color: primary,
              fontWeight: 600,
            }}>
              <span style={{
                color: "#a78bfa",
                fontSize: 16,
              }}>
                {icon}
              </span>
              {label}
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}

      <div style={{
        textAlign: "center",
        padding: "10px 0",
        color: muted,
        fontSize: 11,
      }}>
        MINE ROVER · SMART MINE MONITORING SYSTEM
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

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 14,
        }}>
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

        <div style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
          gap: 14,
        }}>
          <CameraFeed esp32Connected={data.esp32Connected} />

          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: 14,
            minWidth: 0,
          }}>
            <ConnectionStatus
              esp32Connected={data.esp32Connected}
              loraConnected={data.loraConnected}
              isDemo={data.isDemo}
            />

            {/* LIVE SUMMARY */}

            <div className="card" style={{
              padding: "18px 20px",
              flex: 1,
            }}>
              <p className="section-title" style={{
                marginBottom: 12,
              }}>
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
                <div key={item.label} style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 10,
                  padding: "8px 0",
                  borderBottom: "1px solid var(--border-color)",
                }}>
                  <span style={{
                    fontSize: "0.78rem",
                    color: "var(--muted-text)",
                  }}>
                    {item.label}
                  </span>

                  <span style={{
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    fontFamily: "JetBrains Mono, monospace",
                    color: item.color,
                    textAlign: "right",
                  }}>
                    {item.value}
                  </span>
                </div>
              ))}

              <p style={{
                fontSize: "0.62rem",
                color: "var(--muted-text)",
                marginTop: 10,
              }}>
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

  // DARK / LIGHT MODE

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

  // SENSOR DATA

  const data = useSensorData(2000);

  // LOGIN SUCCESS

  const handleLoginSuccess = useCallback((user) => {
    if (user) {
      setIsLoggedIn(true);
      setAuthLoading(false);
    }
  }, []);

  // FIREBASE AUTHENTICATION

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

  // AUTHENTICATION LOADING

  if (authLoading) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--app-bg)",
        color: "var(--primary-text)",
        fontFamily: "Arial, sans-serif",
      }}>
        Checking login...
      </div>
    );
  }

  // LOGIN SCREEN

  if (!isLoggedIn) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  // MAIN DASHBOARD

  return (
    <div className={`mine-rover-app ${
      darkMode ? "dark-mode" : "light-mode"
    }`}>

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

        <div style={{
          display: "flex",
          justifyContent: "flex-end",
          padding: "12px 24px 0",
        }}>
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
              gap: 9,
              padding: "10px 16px",
              borderRadius: 10,
              border: "1px solid var(--border-color)",
              background: activeNav === "profile"
                ? "rgba(139,92,246,0.15)"
                : "var(--card-bg)",
              color: activeNav === "profile"
                ? "#a78bfa"
                : "var(--primary-text)",
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            <span style={{
              width: 26,
              height: 26,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: 11,
              flexShrink: 0,
            }}>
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

          {activeNav !== "profile" && (
            <AlertBanner
              gas={data.gas}
              temp={data.temp}
              humidity={data.humidity}
            />
          )}

          <PageRouter
            activeNav={activeNav}
            data={data}
          />

          {/* FOOTER */}

          <footer className="dashboard-footer">
            MINE ROVER – Smart Mine Monitoring System
            &nbsp;·&nbsp; v1.0 &nbsp;·&nbsp;

            <span style={{
              color: "#d4a84b",
              opacity: 0.7,
            }}>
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
