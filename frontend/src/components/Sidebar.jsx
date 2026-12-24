import { navigate } from "../utils/navigation";

export default function Sidebar({ menuOpen, setMenuOpen, active }) {
  return (
    <>
      {menuOpen && (
        <button
          className="menu-backdrop"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
        />
      )}
      <aside className="sidebar" id="app-sidebar">
        <div className="brand">
          Device Manager
          <button
            className="sidebar-close"
            type="button"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            ×
          </button>
        </div>
        <nav>
          <button
            className={`nav-item ${active === "dashboard" ? "active" : ""}`}
            onClick={() => navigate("/dashboard")}
          >
            <span className="nav-icon">▧</span> Dashboard
          </button>
          <button
            className={`nav-item ${active === "logs" ? "active" : ""}`}
            onClick={() => navigate("/logs")}
          >
            <span className="nav-icon">◷</span> Logs
          </button>
          <button
            className="nav-item"
            onClick={() => navigate("/dashboard")}
          >
            <span className="nav-icon">⚙</span> Settings
          </button>
        </nav>
      </aside>
    </>
  );
}
