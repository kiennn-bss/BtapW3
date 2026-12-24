import { useEffect, useMemo, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import useRequireAuth from "../hooks/useRequireAuth";
import { getLogs } from "../services/logs.service";

const PAGE_SIZE = 10;

export default function LogsPage() {
  useRequireAuth();
  const [logs, setLogs] = useState([]);
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("soiot-auth") === "true") {
      getLogs().then(setLogs);
    }
  }, []);

  const filteredLogs = useMemo(
    () =>
      logs.filter(
        (log) =>
          !search ||
          log.device.toLowerCase().includes(search.toLowerCase()),
      ),
    [logs, search],
  );

  const pageCount = Math.max(1, Math.ceil(filteredLogs.length / PAGE_SIZE));
  const effectivePage = Math.min(page, pageCount);
  const visibleLogs = filteredLogs.slice(
    (effectivePage - 1) * PAGE_SIZE,
    effectivePage * PAGE_SIZE,
  );

  function submitSearch(event) {
    event.preventDefault();
    setSearch(query);
    setPage(1);
  }

  return (
    <div className={`app-shell ${menuOpen ? "menu-open" : ""}`}>
      <Sidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} active="logs" />
      <main className="main-content">
        <Topbar title="Action Logs" menuOpen={menuOpen} onOpenMenu={() => setMenuOpen(true)} />
        <div className="dashboard-body logs-body">
          <section className="devices-card logs-card">
            <div className="section-heading">
              <h3>Action Logs</h3>
              <form className="log-search" onSubmit={submitSearch}>
                <input
                  placeholder="Search device name"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
                <button type="submit">Search</button>
              </form>
            </div>
            <div className="log-table">
              <div className="log-row log-header">
                <span>Device ID</span>
                <span>Name</span>
                <span>Action</span>
                <span>Date</span>
              </div>
              {visibleLogs.map((log) => (
                <div className="log-row" key={log.id}>
                  <span>{String(log.id + 100)}</span>
                  <span>{log.device}</span>
                  <span>{log.action}</span>
                  <span>{log.timestamp}</span>
                </div>
              ))}
            </div>
            <div className="pagination">
              <button
                disabled={effectivePage === 1}
                onClick={() => setPage((current) => current - 1)}
              >
                ‹
              </button>
              {Array.from({ length: pageCount }, (_, index) => index + 1).map(
                (number) => (
                  <button
                    key={number}
                    className={number === effectivePage ? "active" : ""}
                    onClick={() => setPage(number)}
                  >
                    {number}
                  </button>
                ),
              )}
              <button
                disabled={effectivePage === pageCount}
                onClick={() => setPage((current) => current + 1)}
              >
                ›
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
