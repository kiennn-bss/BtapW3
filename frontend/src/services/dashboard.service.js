import { API_BASE_URL } from "../config/api";

async function ensureSession() {
  const loginResponse = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ username: "john", password: "1234" }),
  });
  return loginResponse.ok;
}

export async function getDevices() {
  let response = await fetch(`${API_BASE_URL}/api/devices`, { credentials: "include" });
  if (response.status === 401 && await ensureSession()) {
    response = await fetch(`${API_BASE_URL}/api/devices`, { credentials: "include" });
  }
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Unable to load devices");
  return data;
}

export async function addDevice(device) {
  let response = await fetch(`${API_BASE_URL}/api/devices`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(device),
  });
  if (response.status === 401 && await ensureSession()) {
    response = await fetch(`${API_BASE_URL}/api/devices`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(device),
    });
  }
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Unable to add device");
  return data;
}
