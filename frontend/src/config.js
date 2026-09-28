const apiBaseUrl =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV
    ? "http://localhost:5000"
    : "https://backend-alpha-indol-1jn43ft38m.vercel.app");

export const API_URL = apiBaseUrl.replace(/\/$/, "");