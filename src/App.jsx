
      <div className="dashboard-content">

        <Header
          lastUpdated={data.lastUpdated}
          isDemo={data.isDemo}
          darkMode={darkMode}
          onToggleDarkMode={toggleDarkMode}
        />

        {/* Profile button - works without editing Sidebar */}
        <div style={{
          display: "flex",
          justifyContent: "flex-end",
          padding: "12px 24px 0"
        }}>
          <button
            onClick={() =>
              setActiveNav(
                activeNav === "profile" ? "dashboard" : "profile"
              )
            }
            style={{
              display: "flex",
              alignItems: "center",
              gap: "9px",
              padding: "10px 16px",
              borderRadius: "10px",
              border: "1px solid var(--border-color)",
              background: activeNav === "profile"
                ? "rgba(139,92,246,0.15)"
                : "var(--card-bg)",
              color: activeNav === "profile"
                ? "#a78bfa"
                : "var(--primary-text)",
              cursor: "pointer",
              fontSize: "13px",
              fontWeight: 600
            }}
          >
            <span style={{
              width: "26px",
              height: "26px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: "11px"
            }}>
              {auth.currentUser?.displayName
                ? auth.currentUser.displayName
                    .split(" ")
                    .map((word) => word[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()
                : "U"}
            </span>

            {activeNav === "profile"
              ? "Back to Dashboard"
              : "My Profile"}
          </button>
        </div>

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

          <footer className="dashboard-footer">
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
