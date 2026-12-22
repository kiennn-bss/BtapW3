import { useEffect, useState } from "react";
import { navigate } from "../utils/navigation";
import { API_BASE_URL } from "../config/api";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (localStorage.getItem("soiot-auth") === "true") navigate("/dashboard");
  }, []);

  async function login(event) {
    event.preventDefault();
    setError("");
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username, password }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Login failed");

      localStorage.setItem("soiot-auth", "true");
      localStorage.setItem("soiot-user", username);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="login-page">
      <form className="login-card" onSubmit={login}>
        <h1>SOIOT SYSTEM</h1>
        <div className="login-fields">
          <input
            aria-label="Username"
            placeholder="Username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
          <input
            aria-label="Password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          {error && <div className="login-error">{error}</div>}
        </div>
        <div className="login-actions">
          <button type="submit">LOGIN</button>
          <a href="#">or create new account</a>
        </div>
      </form>
    </main>
  );
}
