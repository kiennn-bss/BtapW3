import { API_BASE_URL } from "../config/api";

export async function getLogs() {
  const response = await fetch(`${API_BASE_URL}/api/logs`, { credentials: "include" });
  if (!response.ok) return [];
  return response.json();
}
