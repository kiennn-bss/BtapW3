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

const chartData = [
  { name: "TV", value: 50, color: "#ef6a8a" },
  { name: "Washer", value: 60, color: "#ecb649" },
  { name: "Refrigerator", value: 80, color: "#4dc1c3" },
  { name: "Selling Fan", value: 100, color: "#ed8d50" },
];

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
      getDevices().then(setDevices);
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

  const referenceDevices = devices.length
    ? devices
    : [
        { name: "TV", id: "00:1B:44:11:3A:B7", type: "127.0.0.2", status: "2021-05-31", value: 50 },
        { name: "Washer", id: "00:1B:44:11:3A:B8", type: "127.0.0.3", status: "2021-05-31", value: 60 },
        { name: "Refrigerator", id: "00:1B:44:11:3A:B9", type: "127.0.0.4", status: "2021-05-31", value: 80 },
        { name: "Selling Fan", id: "00:1B:44:11:3A:C0", type: "127.0.0.5", status: "2021-05-31", value: 100 },
      ];

  const totalPower = referenceDevices.reduce(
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
        <Topbar title="Dashboard" onOpenMenu={() => setMenuOpen(true)} />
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
              {referenceDevices.map((device, index) => (
                <div className="device-row reference-row" key={`${device.id}-${device.name}-${index}`}>
                  <span>{device.name}</span><span>{device.id}</span><span>{device.type}</span>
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
