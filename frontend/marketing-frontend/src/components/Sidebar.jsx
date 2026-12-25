function Sidebar({ setActiveSection, menuOpen, setMenuOpen, showMenuButton = true, isMobile = false }) {
  return (
    <nav
      className={`dashboard-sidebar ${isMobile ? "dashboard-sidebar-mobile" : "dashboard-sidebar-desktop"}`}
      aria-label="Dashboard sections"
    >
      {showMenuButton && (
        <button className="dashboard-menu-trigger" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>
          Menu
        </button>
      )}

      {menuOpen && (
        <ul className="dashboard-menu-list">
          <li>
            <button className="dashboard-menu-button" onClick={() => setActiveSection("Dashboard")}>
              Dashboard
            </button>
          </li>

          <li>
            <button className="dashboard-menu-button" onClick={() => setActiveSection("My Campaigns")}>
              My Campaigns
            </button>
          </li>

          <li>
            <button className="dashboard-menu-button" onClick={() => setActiveSection("Create Campaign")}>
              Create Campaign
            </button>
          </li>

          <li>
            <button className="dashboard-menu-button" onClick={() => setActiveSection("Audience Analysis")}>
              Audience Analysis
            </button>
          </li>

          <li>
            <button className="dashboard-menu-button" onClick={() => setActiveSection("Campaign Generator")}>
              Campaign Generator
            </button>
          </li>
        </ul>
      )}
    </nav>
  );
}

export default Sidebar;
