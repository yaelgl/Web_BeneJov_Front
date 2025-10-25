// src/utils/http.js
import { API_URL, HOST_URL } from "../config/api";

/**
 * authFetch: agrega token Bearer si existe.
 * Puedes usarlo con API_URL o HOST_URL indistintamente.
 */
export async function authFetch(url, options = {}) {
  const token = localStorage.getItem("token");
  const headers = {
    ...(options.headers || {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
  return fetch(url, { ...options, headers });
}

export { API_URL, HOST_URL };
