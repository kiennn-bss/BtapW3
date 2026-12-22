import { useEffect, useState } from "react";
import { addDevice } from "../services/dashboard.service";
import { API_BASE_URL } from "../config/api";
import { navigate } from "../utils/navigation";
import "./dashboard-mobile.css";

export default function MobileDashboardPage({ devices, onDeviceAdded }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [name, setName] = useState("");
  const [ip, setIp] = useState("");
  const [power, setPower] = useState("");
  const [validation, setValidation] = useState("");

  useEffect(() => {
    setValidation("");
  }, [menuOpen]);

  async function submitDevice(event) {
    event.preventDefault();
    if (!name.trim() || !ip.trim()) {
      setValidation("Name and IP are required.");
      return;
    }
    try {
      const device = await addDevice({ name, ip, type: "Sensor", power });
      onDeviceAdded(device);
      setName("");
      setIp("");
      setPower("");
      setValidation("");
    } catch (error) {
      setValidation(error.message);
    }
  }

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
    <div className={`mobile-dashboard ${menuOpen ? "mobile-menu-open" : ""}`}>
      {menuOpen && (
        <button
          className="mobile-menu-backdrop"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
        />
      )}
      <aside className="mobile-sidebar">
        <div className="mobile-brand">▧ Device Manager</div>
        <nav>
          <button className="mobile-nav-item active" onClick={() => navigate("/dashboard")}>
            <span>▧</span> Dashboard
          </button>
          <button className="mobile-nav-item" onClick={() => navigate("/logs")}>
            <span>◷</span> Logs
          </button>
          <button className="mobile-nav-item" onClick={() => navigate("/dashboard")}>
            <span>⚙</span> Settings
          </button>
        </nav>
      </aside>

      <main className="mobile-main">
        <header className="mobile-topbar">
          <button
            className="mobile-hamburger"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <span /><span /><span />
          </button>
          <h1>Dashboard</h1>
          <button className="mobile-logout" onClick={logout}>Log out</button>
        </header>

        <div className="mobile-content">
          <section className="mobile-chart-card">
            <h2>Power Consumption (Kw/h)</h2>
            <div className="mobile-chart-bars" aria-label="Device power chart">
              {[
                ["TV", 50, "#ef6a8a"],
                ["Washer", 60, "#ecb649"],
                ["Refrigerator", 80, "#4dc1c3"],
                ["Selling Fan", 100, "#ed8d50"],
              ].map(([label, value, color]) => (
                <div className="mobile-bar-row" key={label}>
                  <span>{label}</span>
                  <div className="mobile-bar-track">
                    <div
                      className="mobile-bar-fill"
                      style={{ width: `${value}%`, background: color }}
                    />
                  </div>
                  <b>{value}</b>
                </div>
              ))}
            </div>
          </section>

          <form className="mobile-add-device" onSubmit={submitDevice}>
            <label>
              Name
              <input
                value={name}
                placeholder="Enter name"
                onChange={(event) => setName(event.target.value)}
              />
            </label>
            <label>
              IP
              <input
                value={ip}
                placeholder="Enter IP"
                onChange={(event) => setIp(event.target.value)}
              />
            </label>
            <label>
              Power (Kw/h)
              <input
                type="number"
                min="0"
                value={power}
                placeholder="Enter power"
                onChange={(event) => setPower(event.target.value)}
              />
            </label>
            {validation && <div className="mobile-validation">{validation}</div>}
            <button type="submit">ADD DEVICE</button>
          </form>
        </div>
      </main>
    </div>
  );
}
