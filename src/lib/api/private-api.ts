import axios from "axios";
import { env } from "@/src/lib/config/env";

type PrivateApiConfig = {
  getAccessToken: () => string | null;
  onUnauthorized: () => void;
};

const privateApiConfig: PrivateApiConfig = {
  getAccessToken: () => null,
  onUnauthorized: () => {},
};

export function configurePrivateApi(
  config: Partial<PrivateApiConfig>,
) {
  if (config.getAccessToken) {
    privateApiConfig.getAccessToken =
      config.getAccessToken;
  }

  if (config.onUnauthorized) {
    privateApiConfig.onUnauthorized =
      config.onUnauthorized;
  }
}

export const privateApi = axios.create({
  baseURL: env.apiUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

privateApi.interceptors.request.use(
  (config) => {
    const token =
      privateApiConfig.getAccessToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
);

privateApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (
      error.response?.status === 401
    ) {
      privateApiConfig.onUnauthorized();
    }

    return Promise.reject(error);
  },
);
