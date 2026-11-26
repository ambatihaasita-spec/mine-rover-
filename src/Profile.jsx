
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

  const styles = {
    page: {
      padding: '28px',
      color: '#f4f4f5',
      maxWidth: '1200px',
      margin: '0 auto',
      fontFamily: 'inherit',
    },
    card: {
      background: '#15151c',
      border: '1px solid #292932',
      borderRadius: '18px',
      overflow: 'hidden',
      marginBottom: '22px',
    },
    cover: {
      height: '150px',
      background: 'linear-gradient(120deg, #25202f, #30213d, #171b2c)',
      display: 'flex',
      alignItems: 'flex-end',
      padding: '24px',
      boxSizing: 'border-box',
    },
    coverText: {
      color: '#c4b5fd',
      fontSize: '11px',
      letterSpacing: '2px',
      fontWeight: 600,
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '20px',
      marginBottom: '28px',
    },
    heading: {
      fontSize: '28px',
      fontWeight: 700,
      margin: '0 0 8px',
    },
    subtitle: {
      color: '#92929d',
      fontSize: '14px',
      margin: 0,
    },
    status: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '10px 14px',
      borderRadius: '30px',
      background: 'rgba(34,197,94,0.1)',
      color: '#4ade80',
      fontSize: '12px',
      border: '1px solid rgba(34,197,94,0.2)',
    },
    dot: {
      width: '7px',
      height: '7px',
      borderRadius: '50%',
      background: '#4ade80',
    },
    userSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '22px',
      padding: '0 30px',
      marginTop: '-42px',
      position: 'relative',
      flexWrap: 'wrap',
    },
    avatar: {
      width: '90px',
      height: '90px',
      flexShrink: 0,
      borderRadius: '50%',
      border: '5px solid #15151c',
      background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '30px',
      fontWeight: 700,
      color: '#fff',
      overflow: 'hidden',
      boxSizing: 'border-box',
    },
    avatarImage: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
    },
    userInfo: {
      paddingTop: '42px',
      minWidth: 0,
    },
    name: {
      fontSize: '22px',
      fontWeight: 700,
      margin: '0 0 6px',
      overflowWrap: 'anywhere',
    },
    email: {
      fontSize: '14px',
      color: '#a1a1aa',
      margin: 0,
      overflowWrap: 'anywhere',
    },
    tags: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '8px',
      marginTop: '12px',
    },
    tag: {
      fontSize: '11px',
      color: '#c4b5fd',
      background: 'rgba(139,92,246,0.12)',
      padding: '6px 10px',
      borderRadius: '20px',
    },
    divider: {
      height: '1px',
      background: '#292932',
      margin: '28px 30px',
    },
    details: {
      padding: '0 30px 30px',
    },
    sectionTitle: {
      fontSize: '16px',
      fontWeight: 600,
      margin: '0 0 22px',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '24px',
    },
    infoItem: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      minWidth: 0,
    },
    label: {
      color: '#858591',
      fontSize: '12px',
    },
    value: {
      color: '#e4e4e7',
      fontSize: '14px',
      overflowWrap: 'anywhere',
    },
    projectCard: {
      display: 'flex',
      gap: '20px',
      padding: '26px',
      background: '#15151c',
      border: '1px solid #292932',
      borderRadius: '18px',
      marginBottom: '22px',
      boxSizing: 'border-box',
    },
    projectIcon: {
      width: '50px',
      height: '50px',
      flexShrink: 0,
      borderRadius: '14px',
      background: 'rgba(139,92,246,0.15)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '25px',
    },
    projectTitle: {
      fontSize: '16px',
      fontWeight: 600,
      margin: '0 0 10px',
    },
    projectDescription: {
      color: '#a1a1aa',
      fontSize: '13px',
      lineHeight: 1.7,
      margin: 0,
    },
    features: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '8px',
      marginTop: '16px',
    },
    feature: {
      fontSize: '11px',
      color: '#67e8f9',
      background: 'rgba(6,182,212,0.1)',
      border: '1px solid rgba(6,182,212,0.15)',
      padding: '7px 10px',
      borderRadius: '8px',
    },
    loading: {
      padding: '40px',
      textAlign: 'center',
      color: '#a1a1aa',
    },
  };

  if (loading) {
    return (
      <div style={styles.loading}>
        Loading profile...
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

  const name =
    user.displayName ||
    user.email?.split('@')[0] ||
    'Mine Rover User';

  const initials = name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const joinedDate = user.metadata?.creationTime
    ? new Date(user.metadata.creationTime).toLocaleDateString(
        'en-IN',
        {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }
      )
    : 'Not available';

  const accountType =
    user.providerData?.[0]?.providerId === 'google.com'
      ? 'Google Account'
      : 'Email Account';

  const Info = ({ label, value, verified }) => (
    <div style={styles.infoItem}>
      <span style={styles.label}>{label}</span>
      <span
        style={{
          ...styles.value,
          color: verified ? '#4ade80' : '#e4e4e7',
        }}
      >
        {value}
      </span>
    </div>
  );

  return (
    <div style={styles.page}>

      <div style={styles.header}>
        <div>
          <h1 style={styles.heading}>My Profile</h1>
          <p style={styles.subtitle}>
            Manage your account and personal information
          </p>
        </div>

        <div style={styles.status}>
          <span style={styles.dot}></span>
          Active Account
        </div>
      </div>

      <div style={styles.card}>

        <div style={styles.cover}>
          <span style={styles.coverText}>
            MINE ROVER / USER PROFILE
          </span>
        </div>

        <div style={styles.userSection}>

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
            <h2 style={styles.name}>{name}</h2>
            <p style={styles.email}>{user.email}</p>

            <div style={styles.tags}>
              <span style={styles.tag}>Registered User</span>
              <span style={styles.tag}>mine Rover</span>
            </div>
          </div>

        </div>

        <div style={styles.divider}></div>

        <div style={styles.details}>
          <h3 style={styles.sectionTitle}>
            Personal Information
          </h3>

          <div style={styles.grid}>
            <Info label="Full Name" value={name} />

            <Info
              label="Email Address"
              value={user.email || 'Not available'}
            />

            <Info
              label="Account Type"
              value={accountType}
            />

            <Info
              label="Email Verification"
              value={user.emailVerified ? 'Verified' : 'Not verified'}
              verified={user.emailVerified}
            />

            <Info
              label="Member Since"
              value={joinedDate}
            />

            <Info
              label="User ID"
              value={user.uid}
            />
          </div>
        </div>

      </div>

      <div style={styles.projectCard}>

        <div style={styles.projectIcon}>🤖</div>

        <div style={{ minWidth: 0 }}>
          <h3 style={styles.projectTitle}>
            About Mine Rover
          </h3>

          <p style={styles.projectDescription}>
            mine Rover is an intelligent mine monitoring
            rover designed to improve safety through
            real-time environmental monitoring.
          </p>

          <div style={styles.features}>
            <span style={styles.feature}>Gas Monitoring</span>
            <span style={styles.feature}>Temperature</span>
            <span style={styles.feature}>Humidity</span>
            <span style={styles.feature}>Live Camera</span>
          </div>
        </div>

      </div>

    </div>
  );
}
