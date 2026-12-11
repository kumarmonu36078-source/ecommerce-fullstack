
export const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:7000";

export const apiUrl = (path) => `${API_URL}${path}`;
