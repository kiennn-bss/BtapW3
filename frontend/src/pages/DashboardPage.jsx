import { useEffect, useState } from "react";
import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import useRequireAuth from "../hooks/useRequireAuth";
import { addDevice, getDevices } from "../services/dashboard.service";
import MobileDashboardPage from "./MobileDashboardPage";

const chartColors = ["#ef6a8a", "#ecb649", "#4dc1c3", "#ed8d50", "#7d70b2", "#5da5d9"];

export default function DashboardPage() {
  useRequireAuth();
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 414);
  const [devices, setDevices] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", ip: "", type: "Sensor", power: "" });
  const [validation, setValidation] = useState("");

  useEffect(() => {
    const updateViewport = () => setIsMobile(window.innerWidth <= 414);
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  useEffect(() => {
    if (localStorage.getItem("soiot-auth") === "true") {
      getDevices().then(setDevices).catch(() => setDevices([]));
    }
  }, []);

  if (isMobile) {
    return (
      <MobileDashboardPage
        devices={devices}
        onDeviceAdded={(device) => setDevices((current) => [device, ...current])}
      />
    );
  }

  const chartData = devices.map((device, index) => ({
    name: device.name,
    value: Number(device.value) || 0,
    color: chartColors[index % chartColors.length],
  }));

  const totalPower = devices.reduce(
    (total, device) => total + (Number(device.value) || 0),
    0,
  );

  async function submitDevice(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.ip.trim()) {
      setValidation("Name and IP are required.");
      return;
    }
    try {
      const device = await addDevice(form);
      setDevices((current) => [device, ...current]);
      setForm({ name: "", ip: "", type: "Sensor", power: "" });
      setValidation("");
    } catch (error) {
      setValidation(error.message);
    }
  }

  return (
    <div className={`app-shell ${menuOpen ? "menu-open" : ""}`}>
      <Sidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} active="dashboard" />
      <main className="main-content">
        <Topbar title="Dashboard" menuOpen={menuOpen} onOpenMenu={() => setMenuOpen(true)} />
        <div className="dashboard-body">
          <section className="chart-card">
            <h3>Power Consumption (Kw/h)</h3>
            <div className="chart-wrap">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius="48%"
                    outerRadius="82%"
                    stroke="#fff"
                    strokeWidth={2}
                  >
                    {chartData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="chart-legend">
              {chartData.map((entry) => (
                <span key={entry.name}><i style={{ background: entry.color }} />{entry.name}</span>
              ))}
            </div>
          </section>
          <section className="devices-card dashboard-card">
            <div className="device-table">
              <div className="device-row device-header reference-header">
                <span>Devices</span><span>MAC Address</span><span>IP</span><span>Created Date</span><span>Power Consumption (Kw/h)</span>
              </div>
              {devices.length === 0 && (
                <div className="device-row reference-row">
                  <span>No devices found</span>
                </div>
              )}
              {devices.map((device, index) => (
                <div className="device-row reference-row" key={`${device.id}-${device.name}-${index}`}>
                  <span>{device.name}</span><span>{device.id}</span><span>{device.ip || device.type}</span>
                  <span>{device.status}</span><span>{device.value || "-"}</span>
                </div>
              ))}
              <div className="device-row reference-total">
                <span /><span /><span /><span><b>Total</b></span><b>{totalPower}</b>
              </div>
            </div>
          </section>
          <form className="add-device-panel" onSubmit={submitDevice}>
            <label>
              Name
              <input
                placeholder="Enter name"
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
              />
            </label>
            <label>
              IP
              <input
                placeholder="Enter IP"
                value={form.ip}
                onChange={(event) => setForm({ ...form, ip: event.target.value })}
              />
            </label>
            <label>
              Power (Kw/h)
              <input
                type="number"
                min="0"
                placeholder="Enter power"
                value={form.power}
                onChange={(event) => setForm({ ...form, power: event.target.value })}
              />
            </label>
            {validation && <div className="login-error">{validation}</div>}
            <button className="add-device" type="submit">ADD DEVICE</button>
          </form>
        </div>
      </main>
    </div>
  );
}
