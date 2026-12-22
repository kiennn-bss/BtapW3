import { API_BASE_URL } from "../config/api";
import { navigate } from "../utils/navigation";

export default function Topbar({ title, onOpenMenu }) {
  async function logout() {
    localStorage.removeItem("soiot-auth");
    localStorage.removeItem("soiot-user");
    await fetch(`${API_BASE_URL}/api/auth/logout`, {
      method: "POST",
      credentials: "include",
    }).catch(() => {});
    navigate("/login");
  }

  return (
    <header className="topbar">
      <button className="hamburger" aria-label="Open menu" onClick={onOpenMenu}>
        <span /><span /><span />
      </button>
      <h2>{title}</h2>
      <div className="topbar-actions">
        <span className="welcome"><span className="user-icon">●</span> Welcome John</span>
        <button className="topbar-logout" onClick={logout}>Log out</button>
      </div>
    </header>
  );
}
