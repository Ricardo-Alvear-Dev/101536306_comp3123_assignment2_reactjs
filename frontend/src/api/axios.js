import axios from "axios";
import { getToken, clearSession } from "../utils/session";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
  headers: {
    Accept: "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = getToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

api.interceptors.response.use(
  (response) => response,

  (error) => {
    const status = error.response?.status;
    const url = error.config?.url;

    const isAuthRequest = url === "/user/login" || url === "/user/signup";

    const requestToken = error.config?.headers?.Authorization;

    if (
      status === 401 &&
      !isAuthRequest &&
      getToken() &&
      requestToken === `Bearer ${getToken()}`
    ) {
      clearSession();

      window.dispatchEvent(new Event("session-expired"));
    }

    return Promise.reject(error);
  },
);

export default api;
