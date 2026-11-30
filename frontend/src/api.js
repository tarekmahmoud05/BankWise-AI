import { API_URL } from "./constants";

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

async function request(path, options = {}, timeoutMs = 90000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: { "Content-Type": "application/json" },
      signal: ctrl.signal,
    });
    if (!res.ok) throw new ApiError(`Server returned ${res.status}`, res.status);
    return await res.json();
  } catch (err) {
    if (err instanceof ApiError) throw err;
    if (err.name === "AbortError") throw new ApiError("The server took too long to answer.", 0);
    throw new ApiError("Cannot reach the server.", 0);
  } finally {
    clearTimeout(timer);
  }
}

export const sendChat = (sessionId, message) =>
  request("/chat", { method: "POST", body: JSON.stringify({ session_id: sessionId, message }) });

export const resetSession = (sessionId) =>
  request("/reset", { method: "POST", body: JSON.stringify({ session_id: sessionId }) }, 10000);

export const checkHealth = () => request("/health", { method: "GET" }, 5000);
