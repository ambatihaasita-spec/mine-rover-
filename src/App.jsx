
import Chatbot from './Chatbot';
import Login from './Login';
import React, { useState, useEffect } from 'react';

import {
  onAuthStateChanged,
  reload,
  signOut,
  getRedirectResult
} from 'firebase/auth';

import { auth, authReady } from './firebase';

import useSensorData from './hooks/useSensorData';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import AlertBanner from './components/AlertBanner';
import GasCard from './components/sensors/GasCard';
import TempCard from './components/sensors/TempCard';
import HumidityCard from './components/sensors/HumidityCard';
import BatteryCard from './components/sensors/BatteryCard';
import SensorGraphs from './components/SensorGraphs';
import CameraFeed from './components/CameraFeed';
import ConnectionStatus from './components/ConnectionStatus';
import GasPage from './components/pages/GasPage';
import ClimatePage from './components/pages/ClimatePage';
import CameraPage from './components/pages/CameraPage';
import BatteryPage from './components/pages/BatteryPage';
import GraphsPage from './components/pages/GraphsPage';

// Dashboard overview
function DashboardView({ data }) {
  return (
    <>
      <section>
        <p className="section-title">Sensor Readings</p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4,1fr)',
          gap: '14px'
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
          display: 'grid',
          gridTemplateColumns: '2fr 1fr',
          gap: '14px'
        }}>
          <CameraFeed
            esp32Connected={data.esp32Connected}
          />

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '14px'
          }}>
            <ConnectionStatus
              esp32Connected={data.esp32Connected}
              loraConnected={data.loraConnected}
              isDemo={data.isDemo}
            />

            <div className="card" style={{
              padding: '18px 20px',
              flex: 1
            }}>
              <p className="section-title" style={{
                marginBottom: '12px'
              }}>
                Live Summary
              </p>

              {[
                {
                  label: 'Gas',
                  value: `${Math.round(data.gas)} ppm`,
                  color: '#06b6d4'
                },
                {
                  label: 'Temperature',
                  value: `${data.temp.toFixed(1)} °C`,
                  color: '#f97316'
                },
                {
                  label: 'Humidity',
                  value: `${data.humidity.toFixed(1)} %`,
                  color: '#8b5cf6'
                },
                {
                  label: 'Battery',
                  value: `${data.battery.toFixed(0)}% · ${data.voltage.toFixed(2)}V`,
                  color: '#10b981'
                }
              ].map(item => (
                <div
                  key={item.label}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '8px 0',
                    borderBottom: '1px solid #e8edf4'
                  }}
                >
                  <span style={{
                    fontSize: '0.78rem',
                    color: '#5a6578'
                  }}>
                    {item.label}
                  </span>

                  <span style={{
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    fontFamily: 'JetBrains Mono, monospace',
                    color: item.color
                  }}>
                    {item.value}
                  </span>
                </div>
              ))}

              <p style={{
                fontSize: '0.62rem',
                color: '#4a5568',
                marginTop: '10px',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}>
                <span className="dot-live" style={{
                  width: '5px',
                  height: '5px',
                  borderRadius: '50%',
                  background: '#d4a84b',
                  display: 'inline-block'
                }} />

                Updates every 2 seconds
              </p>
            </div>
          </div>
        </div>
      </section>

      <SensorGraphs history={data.history} />
    </>
  );
}

// Dashboard page router
function PageRouter({ activeNav, data }) {
  switch (activeNav) {
    case 'gas':
      return <GasPage data={data} />;

    case 'climate':
      return <ClimatePage data={data} />;

    case 'camera':
      return <CameraPage data={data} />;

    case 'battery':
      return <BatteryPage data={data} />;

    case 'graphs':
      return <GraphsPage data={data} />;

    default:
      return <DashboardView data={data} />;
  }
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [activeNav, setActiveNav] = useState('dashboard');

  const data = useSensorData(2000);

  useEffect(() => {
    let active = true;
    let unsubscribe = null;

    const initializeAuth = async () => {
      try {
        // Wait until Firebase persistence is ready
        await authReady;

        // Process Google redirect result
        try {
          await getRedirectResult(auth);
        } catch (error) {
          console.error(
            'Google redirect result error:',
            error.code,
            error.message
          );
        }

        if (!active) return;

        // Listen for Firebase login state
        unsubscribe = onAuthStateChanged(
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

              const isGoogleUser = user.providerData.some(
                provider =>
                  provider.providerId === 'google.com'
              );

              if (isGoogleUser || user.emailVerified) {
                setIsLoggedIn(true);
              } else {
                await signOut(auth);
                setIsLoggedIn(false);
              }

            } catch (error) {
              console.error(
                'Authentication check failed:',
                error
              );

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

      } catch (error) {
        console.error(
          'Firebase initialization failed:',
          error
        );

        if (active) {
          setIsLoggedIn(false);
          setAuthLoading(false);
        }
      }
    };

    initializeAuth();

    return () => {
      active = false;

      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  // Authentication loading screen
  if (authLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f0f4f8',
        color: '#475569',
        fontFamily: 'Arial, sans-serif'
      }}>
        Checking login...
      </div>
    );
  }

  // Login page
  if (!isLoggedIn) {
    return (
      <Login
        onLoginSuccess={() => setIsLoggedIn(true)}
      />
    );
  }

  // Main dashboard
  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      background: '#f0f4f8'
    }}>
      <Sidebar
        active={activeNav}
        onSelect={setActiveNav}
      />

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minWidth: 0
      }}>
        <Header
          lastUpdated={data.lastUpdated}
          isDemo={data.isDemo}
        />

        <main style={{
          flex: 1,
          overflowY: 'auto',
          padding: '28px 32px',
          display: 'flex',
          flexDirection: 'column',
          gap: '28px'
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
            textAlign: 'center',
            fontSize: '0.65rem',
            color: '#8896aa',
            paddingTop: '16px',
            borderTop: '1px solid #e2e8f0'
          }}>
            MINE ROVER – Smart Mine Monitoring System
            &nbsp;·&nbsp; v1.0 &nbsp;·&nbsp;

            <span style={{
              color: '#d4a84b',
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
