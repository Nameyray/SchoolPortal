/* eslint-disable @typescript-eslint/no-explicit-any */
import axios, {
  AxiosError,
  AxiosRequestConfig,
  AxiosStatic,
  InternalAxiosRequestConfig,
} from "axios";
import {
  FAILED_LOGIN_REQUIRED,
  LOCAL_STORAGE_SESSION_KEY,
  type ApiResponse,
  type LoginResponse,
  type RequestCustomConfig,
} from "../model/Model";
import { API_ROUTES } from "../utils/Routes";
import { getApiUrl } from "./Helpers";
import LocalStorageUtil from "./LocalStorageUtil";

interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

const apiUrl = getApiUrl();

let isRefreshing = false;
let refreshQueue: any[] = [];

const processQueue = (error: any, token: string | null = null) => {
  refreshQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  refreshQueue = [];
};

const buildCustomAxiosInstance = () => {
  const axiosInstance = axios.create();
  axiosInstance.defaults.baseURL = apiUrl;
  axiosInstance.defaults.headers.Accept = "application/json";
  axiosInstance.defaults.headers.common["Content-Type"] = "application/json";
  return axiosInstance;
};

export function setupAxios(axios: AxiosStatic) {
  axios.defaults.baseURL = apiUrl;
  axios.defaults.headers.Accept = "application/json";
  axios.defaults.headers.common["Content-Type"] = "application/json";

  axios.interceptors.request.use((config) => {
    const session = LocalStorageUtil.getItem<LoginResponse>(
      LOCAL_STORAGE_SESSION_KEY
    );

    if (session?.accessToken) {
      config.headers.Authorization = `Bearer ${session.accessToken}`;
    }
    return config;
  });

  axios.interceptors.response.use(
    (response) => response,
    async (error: AxiosError<ApiResponse<any>>) => {
      const originalRequest = error.config as CustomAxiosRequestConfig;
      const responseData = error.response?.data as ApiResponse<any> | undefined;

      if (
        error.response?.status === 401 &&
        responseData?.message === FAILED_LOGIN_REQUIRED &&
        !originalRequest._retry
      ) {
        // If a refresh is already happening, add this request to the queue
        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            refreshQueue.push({ resolve, reject });
          })
            .then((token) => {
              originalRequest.headers.Authorization = `Bearer ${token}`;
              return axios(originalRequest);
            })
            .catch((err) => {
              return Promise.reject(err);
            });
        }

        originalRequest._retry = true;
        isRefreshing = true;

        const session = LocalStorageUtil.getItem<LoginResponse>(
          LOCAL_STORAGE_SESSION_KEY
        );
        const refreshToken = session?.refresh_token;

        return new Promise((resolve, reject) => {
          buildCustomAxiosInstance()
            .get<ApiResponse<LoginResponse>>(API_ROUTES.AUTH.REFRESH_TOKEN, {
              headers: { Authorization: `Bearer ${refreshToken}` },
            })
            .then((refreshResponse) => {
              const newSessionData = refreshResponse.data.data as LoginResponse;
              LocalStorageUtil.setItem(
                LOCAL_STORAGE_SESSION_KEY,
                newSessionData
              );

              // 1. Resolve all queued requests with the new token
              processQueue(null, newSessionData.accessToken);

              // 2. Resolve the current request
              originalRequest.headers.Authorization = `Bearer ${newSessionData.accessToken}`;
              resolve(axios(originalRequest));
            })
            .catch((err) => {
              // If refresh fails, reject everything in queue and this request
              processQueue(err, null);
              reject(err);
            })
            .finally(() => {
              isRefreshing = false;
            });
        });
      }

      return Promise.reject(error);
    }
  );
}

class ApiClient {
  constructor() {}

  async get<T = any>({
    url,
    config,
  }: {
    url: string;
    config?: RequestCustomConfig;
  }): Promise<T> {
    const response = await axios.get<ApiResponse<T>>(url, config);
    return response.data.data;
  }

  async post<T = any, D = any>({
    url,
    config,
    data,
  }: {
    url: string;
    config?: RequestCustomConfig;
    data?: D;
  }): Promise<T> {
    const response = await axios.post<ApiResponse<T>>(url, data, config);
    return response.data.data;
  }

  async put<T = any, D = any>({
    url,
    config,
    data,
  }: {
    url: string;
    config?: RequestCustomConfig;
    data?: D;
  }): Promise<T> {
    const response = await axios.put<ApiResponse<T>>(url, data, config);
    return response.data.data;
  }

  async patch<T = any, D = any>({
    url,
    config,
    data,
  }: {
    url: string;
    config?: RequestCustomConfig;
    data?: D;
  }): Promise<T> {
    const response = await axios.patch<ApiResponse<T>>(url, data, config);
    return response.data.data;
  }

  async delete<T = any>({
    url,
    config,
  }: {
    url: string;
    config?: AxiosRequestConfig;
  }): Promise<T> {
    const response = await axios.delete<ApiResponse<T>>(url, config);
    return response.data.data;
  }

  async readFile({
    url,
    config,
  }: {
    url: string;
    config?: AxiosRequestConfig;
  }): Promise<Blob> {
    const response = await axios.get<Blob>(url, {
      ...config,
      responseType: "blob",
    });
    return response.data;
  }

  async readFileAsPost<Blob, D = any>({
    url,
    config,
    data,
  }: {
    url: string;
    config?: RequestCustomConfig;
    data?: D;
  }): Promise<Blob> {
    const response = await axios.post<Blob>(url, data, {
      ...config,
      responseType: "blob",
    });
    return response.data;
  }
}

export { ApiClient };
