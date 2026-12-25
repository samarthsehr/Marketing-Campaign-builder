function Navbar({ setPage, menuOpen, setMenuOpen, children }) {
  return (
    <nav className="dashboard-navbar" aria-label="Dashboard navigation">
      <div className="dashboard-navbar-row">
        <div className="dashboard-brand">
          <span className="dashboard-brand-mark" aria-hidden="true">MC</span>
          <h2>Marketing Campaign Builder</h2>
        </div>
        <div className="dashboard-navbar-controls">
          <button
            className="dashboard-mobile-menu-trigger"
            type="button"
            aria-controls="dashboard-mobile-menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            Menu
          </button>
          <button
            className="dashboard-logout"
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("userName");
              setPage("home");
            }}
          >
            Logout
          </button>
        </div>
      </div>
      <div className={`dashboard-mobile-sidebar ${menuOpen ? "is-open" : ""}`} id="dashboard-mobile-menu">
        {children}
      </div>
    </nav>
  );
}

export default Navbar;
