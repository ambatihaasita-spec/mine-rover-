
import React, { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const name =
    user?.displayName ||
    user?.email?.split('@')[0] ||
    'Mine Rover User';

  const initials = name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const joinedDate = user?.metadata?.creationTime
    ? new Date(user.metadata.creationTime).toLocaleDateString(
        'en-IN',
        {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }
      )
    : 'Unavailable';

  const accountType =
    user?.providerData?.some(
      (provider) => provider.providerId === 'google.com'
    )
      ? 'Google Account'
      : 'Email Account';

  const verified = user?.emailVerified;

  const styles = {
    page: {
      padding: '28px',
      maxWidth: '1250px',
      margin: '0 auto',
      color: '#f4f4f5',
      fontFamily: 'inherit',
    },

    top: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '18px',
      marginBottom: '28px',
    },

    eyebrow: {
      color: '#a78bfa',
      fontSize: '11px',
      letterSpacing: '3px',
      fontWeight: 700,
      marginBottom: '10px',
    },

    heading: {
      fontSize: 'clamp(26px, 4vw, 36px)',
      fontWeight: 800,
      margin: '0 0 8px',
      letterSpacing: '-1px',
    },

    subtitle: {
      color: '#9292a5',
      fontSize: '14px',
      margin: 0,
    },

    badge: {
      display: 'flex',
      alignItems: 'center',
      gap: '9px',
      padding: '11px 16px',
      borderRadius: '30px',
      background: 'rgba(34,197,94,0.08)',
      border: '1px solid rgba(34,197,94,0.22)',
      color: '#4ade80',
      fontSize: '12px',
      fontWeight: 600,
    },

    dot: {
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      background: '#4ade80',
      boxShadow: '0 0 12px #4ade80',
    },

    hero: {
      position: 'relative',
      overflow: 'hidden',
      background: 'linear-gradient(135deg, #171426 0%, #171b30 55%, #10242d 100%)',
      border: '1px solid #303044',
      borderRadius: '24px',
      padding: '30px',
      marginBottom: '22px',
    },

    heroGlow: {
      position: 'absolute',
      width: '260px',
      height: '260px',
      borderRadius: '50%',
      background: 'rgba(139,92,246,0.12)',
      filter: 'blur(70px)',
      top: '-100px',
      right: '-50px',
      pointerEvents: 'none',
    },

    heroTop: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      color: '#a5b4fc',
      fontSize: '10px',
      fontWeight: 700,
      letterSpacing: '2px',
      marginBottom: '28px',
    },

    heroContent: {
      display: 'flex',
      alignItems: 'center',
      gap: '24px',
      flexWrap: 'wrap',
      position: 'relative',
    },

    avatar: {
      width: '105px',
      height: '105px',
      borderRadius: '25px',
      background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
      border: '1px solid rgba(255,255,255,0.2)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '34px',
      fontWeight: 800,
      color: '#fff',
      overflow: 'hidden',
      flexShrink: 0,
      boxShadow: '0 12px 35px rgba(139,92,246,0.2)',
    },

    avatarImage: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
    },

    userInfo: {
      flex: 1,
      minWidth: '200px',
    },

    welcome: {
      color: '#a1a1aa',
      fontSize: '12px',
      margin: '0 0 8px',
    },

    name: {
      fontSize: 'clamp(22px, 4vw, 30px)',
      fontWeight: 800,
      margin: '0 0 8px',
      overflowWrap: 'anywhere',
    },

    email: {
      color: '#a1a1aa',
      fontSize: '14px',
      margin: '0 0 16px',
      overflowWrap: 'anywhere',
    },

    tags: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '8px',
    },

    tag: {
      fontSize: '11px',
      color: '#c4b5fd',
      background: 'rgba(139,92,246,0.12)',
      border: '1px solid rgba(139,92,246,0.2)',
      padding: '7px 11px',
      borderRadius: '8px',
    },

    sectionHeading: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '12px',
      margin: '30px 0 16px',
    },

    sectionTitle: {
      fontSize: '17px',
      fontWeight: 700,
      margin: 0,
    },

    sectionLabel: {
      color: '#717184',
      fontSize: '10px',
      letterSpacing: '1.5px',
      fontWeight: 600,
    },

    infoGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '14px',
    },

    infoCard: {
      background: '#15151c',
      border: '1px solid #292932',
      borderRadius: '16px',
      padding: '20px',
      minWidth: 0,
      boxSizing: 'border-box',
    },

    infoTop: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      marginBottom: '15px',
    },

    infoIcon: {
      width: '34px',
      height: '34px',
      borderRadius: '10px',
      background: 'rgba(139,92,246,0.12)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '16px',
    },

    infoLabel: {
      color: '#858591',
      fontSize: '12px',
    },

    infoValue: {
      color: '#e4e4e7',
      fontSize: '14px',
      fontWeight: 600,
      overflowWrap: 'anywhere',
    },

    project: {
      background: 'linear-gradient(135deg, #15151c, #171b29)',
      border: '1px solid #292932',
      borderRadius: '20px',
      padding: '26px',
      marginTop: '22px',
      overflow: 'hidden',
    },

    projectHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      marginBottom: '18px',
    },

    projectIcon: {
      width: '58px',
      height: '58px',
      borderRadius: '16px',
      background: 'linear-gradient(135deg, #8b5cf6, #0891b2)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '28px',
      flexShrink: 0,
    },

    projectTitle: {
      fontSize: '20px',
      fontWeight: 800,
      margin: '0 0 6px',
    },

    projectSubtitle: {
      color: '#a78bfa',
      fontSize: '10px',
      letterSpacing: '2px',
      fontWeight: 700,
      margin: 0,
    },

    description: {
      color: '#a1a1aa',
      fontSize: '13px',
      lineHeight: 1.8,
      margin: '0 0 22px',
      maxWidth: '750px',
    },

    featureGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
      gap: '10px',
    },

    feature: {
      background: 'rgba(255,255,255,0.025)',
      border: '1px solid #30303b',
      borderRadius: '12px',
      padding: '15px',
    },

    featureIcon: {
      fontSize: '20px',
      marginBottom: '10px',
    },

    featureName: {
      color: '#e4e4e7',
      fontSize: '12px',
      fontWeight: 600,
    },

    footer: {
      display: 'flex',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: '10px',
      color: '#666675',
      fontSize: '10px',
      letterSpacing: '1px',
      marginTop: '24px',
    },

    loading: {
      padding: '60px 20px',
      textAlign: 'center',
      color: '#a1a1aa',
    },
  };

  if (loading) {
    return (
      <div style={styles.loading}>
        Loading your profile...
      </div>
    );
  }

  if (!user) {
    return (
      <div style={styles.loading}>
        Please sign in to view your profile.
      </div>
    );
  }

  const InfoCard = ({ icon, label, value, color }) => (
    <div style={styles.infoCard}>
      <div style={styles.infoTop}>
        <div style={styles.infoIcon}>{icon}</div>
        <span style={styles.infoLabel}>{label}</span>
      </div>

      <div
        style={{
          ...styles.infoValue,
          color: color || '#e4e4e7',
        }}
      >
        {value}
      </div>
    </div>
  );

  const features = [
    { icon: '🧪', name: 'Gas Monitoring' },
    { icon: '🌡️', name: 'Temperature' },
    { icon: '💧', name: 'Humidity' },
    { icon: '📷', name: 'Live Camera' },
    { icon: '📡', name: 'LoRa Communication' },
    { icon: '🤖', name: 'Rover Control' },
  ];

  return (
    <div style={styles.page}>

      {/* PROFILE HEADER */}
      <div style={styles.top}>
        <div>
          <div style={styles.eyebrow}>
            MINE ROVER / USER CENTER
          </div>

          <h1 style={styles.heading}>
            My Profile
          </h1>

          <p style={styles.subtitle}>
            Your account and project identity
          </p>
        </div>

        <div style={styles.badge}>
          <span style={styles.dot}></span>
          Signed In
        </div>
      </div>

      {/* PROFILE HERO */}
      <div style={styles.hero}>
        <div style={styles.heroGlow}></div>

        <div style={styles.heroTop}>
          <span>◈</span>
          ACCOUNT IDENTIFICATION
        </div>

        <div style={styles.heroContent}>
          <div style={styles.avatar}>
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt="Profile"
                style={styles.avatarImage}
              />
            ) : (
              initials
            )}
          </div>

          <div style={styles.userInfo}>
            <p style={styles.welcome}>
              Welcome back,
            </p>

            <h2 style={styles.name}>
              {name}
            </h2>

            <p style={styles.email}>
              {user.email || 'Email unavailable'}
            </p>

            <div style={styles.tags}>
              <span style={styles.tag}>
                👤 Registered User
              </span>

              <span style={styles.tag}>
                🤖 Mine Rover
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ACCOUNT DETAILS */}
      <div style={styles.sectionHeading}>
        <h3 style={styles.sectionTitle}>
          Account Information
        </h3>

        <span style={styles.sectionLabel}>
          PERSONAL DETAILS
        </span>
      </div>

      <div style={styles.infoGrid}>
        <InfoCard
          icon="✉️"
          label="Email Address"
          value={user.email || 'Unavailable'}
        />

        <InfoCard
          icon="🔐"
          label="Email Verification"
          value={verified ? 'Verified' : 'Not verified'}
          color={verified ? '#4ade80' : '#fbbf24'}
        />

        <InfoCard
          icon="🌐"
          label="Account Type"
          value={accountType}
        />

        <InfoCard
          icon="📅"
          label="Member Since"
          value={joinedDate}
        />
      </div>

      {/* PROJECT SHOWCASE */}
      <div style={styles.project}>
        <div style={styles.projectHeader}>
          <div style={styles.projectIcon}>
            🤖
          </div>

          <div>
            <h3 style={styles.projectTitle}>
              Mine Rover
            </h3>

            <p style={styles.projectSubtitle}>
              SMART MINE MONITORING SYSTEM
            </p>
          </div>
        </div>

        <p style={styles.description}>
          Mine Rover is an intelligent mine monitoring
          rover designed to improve safety through
          environmental sensing, remote communication,
          and live camera monitoring.
        </p>

        <div style={styles.sectionHeading}>
          <h3 style={styles.sectionTitle}>
            System Capabilities
          </h3>

          <span style={styles.sectionLabel}>
            PROJECT MODULES
          </span>
        </div>

        <div style={styles.featureGrid}>
          {features.map((feature) => (
            <div
              key={feature.name}
              style={styles.feature}
            >
              <div style={styles.featureIcon}>
                {feature.icon}
              </div>

              <div style={styles.featureName}>
                {feature.name}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <div style={styles.footer}>
        <span>MINE ROVER</span>
        <span>USER PROFILE PANEL</span>
      </div>

    </div>
  );
}
