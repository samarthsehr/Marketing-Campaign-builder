const API_BASE_URL = (
  import.meta.env.VITE_API_URL ||
  "https://marketing-campaign-builder.onrender.com"
).replace(/\/+$/, "");

export default API_BASE_URL;
