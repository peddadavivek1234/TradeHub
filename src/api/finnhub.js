import axios from "axios";

// Create Axios instance
const finnhub = axios.create({
  baseURL: "https://finnhub.io/api/v1",
  timeout: 10000,
});

// Automatically attach API key to every request
finnhub.interceptors.request.use(
  (config) => {
    config.params = {
      ...config.params,
      token: import.meta.env.VITE_FINNHUB_API_KEY,
    };
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle API errors
finnhub.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error("Finnhub API Error:", error.response.data);
    } else {
      console.error("Network Error:", error.message);
    }
    return Promise.reject(error);
  }
);

export default finnhub;