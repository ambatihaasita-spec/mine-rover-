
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

// Dashboard overview
function DashboardView({ data }) {
  return (
    <>
      <section>
        <p className="section-title">Sensor Readings</p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "14px"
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

      <section>
        <p className="section-title">Camera &amp; Connectivity</p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "14px"
        }}>
          <CameraFeed esp32Connected={data.esp32Connected} />

          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "14px"
          }}>
            <ConnectionStatus
              esp32Connected={data.esp32Connected}
              loraConnected={data.loraConnected}
              isDemo={data.isDemo}
            />

            <div className="card" style={{
              padding: "18px 20px",
              flex: 1
            }}>
              <p className="section-title" style={{
                marginBottom: "12px"
              }}>
                Live Summary
              </p>

              {[
                {
                  label: "Gas",
                  value: `${Math.round(data.gas)} ppm`,
                  color: "#06b6d4"
                },
                {
                  label: "Temperature",
                  value: `${data.temp.toFixed(1)} °C`,
                  color: "#f97316"
                },
                {
                  label: "Humidity",
                  value: `${data.humidity.toFixed(1)} %`,
                  color: "#8b5cf6"
                },
                {
                  label: "Battery",
                  value: `${data.battery.toFixed(0)}% · ${data.voltage.toFixed(2)}V`,
                  color: "#10b981"
                }
              ].map((item) => (
                <div key={item.label} style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "8px 0",
                  borderBottom: "1px solid var(--border-color)"
                }}>
                  <span style={{
                    fontSize: "0.78rem",
                    color: "var(--muted-text)"
                  }}>
                    {item.label}
                  </span>

                  <span style={{
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    fontFamily: "JetBrains Mono, monospace",
                    color: item.color
                  }}>
                    {item.value}
                  </span>
                </div>
              ))}

              <p style={{
                fontSize: "0.62rem",
                color: "var(--muted-text)",
                marginTop: "10px"
              }}>
                ● Updates every 2 seconds
              </p>
            </div>
          </div>
        </div>
      </section>

      <SensorGraphs history={data.history} />
    </>
  );
}

// Page navigation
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
    default:
      return <DashboardView data={data} />;
  }
}

// Main App
export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [activeNav, setActiveNav] = useState("dashboard");

  // Theme state
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("mineRoverTheme") === "dark";
  });

  // Save theme and apply it
  useEffect(() => {
    localStorage.setItem(
      "mineRoverTheme",
      darkMode ? "dark" : "light"
    );

    document.documentElement.dataset.theme =
      darkMode ? "dark" : "light";
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode((previous) => !previous);
  };

  const data = useSensorData(2000);

  // Login callback
  const handleLoginSuccess = useCallback((user) => {
    if (user) {
      setIsLoggedIn(true);
      setAuthLoading(false);
    }
  }, []);

  // Firebase authentication listener
  useEffect(() => {
    let active = true;

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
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
          setIsLoggedIn(false);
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
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  // Loading screen
  if (authLoading) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: darkMode ? "#111827" : "#f0f4f8",
        color: darkMode ? "#f1f5f9" : "#475569",
        fontFamily: "Arial, sans-serif"
      }}>
        Checking login...
      </div>
    );
  }

  // Login screen
  if (!isLoggedIn) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  // Main dashboard
  return (
    <div
      className={darkMode ? "mine-rover-app dark-mode" : "mine-rover-app light-mode"}
      style={{
        display: "flex",
        minHeight: "100vh",
        background: darkMode ? "#0f172a" : "#f0f4f8",
        transition: "background 0.25s ease"
      }}
    >
      <Sidebar
        active={activeNav}
        onSelect={setActiveNav}
      />

      <div style={{
        display: "flex",
        flexDirection: "column",
        flex: 1,
        minWidth: 0
      }}>
        <Header
          lastUpdated={data.lastUpdated}
          isDemo={data.isDemo}
          darkMode={darkMode}
          onToggleDarkMode={toggleDarkMode}
        />

        <main style={{
          flex: 1,
          overflowY: "auto",
          padding: "28px 32px",
          display: "flex",
          flexDirection: "column",
          gap: "28px",
          background: darkMode ? "#0f172a" : "#f0f4f8",
          color: darkMode ? "#f1f5f9" : "#1a2234",
          transition: "background 0.25s ease"
        }}>
          <AlertBanner
            gas={data.gas}
            temp={data.temp}
            humidity={data.humidity}
          />

          <PageRouter
            activeNav={activeNav}
            data={data}
          />

          <footer style={{
            textAlign: "center",
            fontSize: "0.65rem",
            color: darkMode ? "#94a3b8" : "#8896aa",
            paddingTop: "16px",
            borderTop: `1px solid ${darkMode ? "#334155" : "#e2e8f0"}`
          }}>
            MINE ROVER – Smart Mine Monitoring System
            &nbsp;·&nbsp; v1.0 &nbsp;·&nbsp;

            <span style={{
              color: "#d4a84b",
              opacity: 0.7
            }}>
              Demo data active
            </span>
          </footer>
        </main>
      </div>

      <Chatbot />
    </div>
  );
}
