import axios, {
  AxiosError,
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
} from "axios";

const api = axios.create({
  baseURL: "http://laravelp1.test/api",
  withCredentials: true, // required for refresh cookie
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

/* ===============================
   REQUEST INTERCEPTOR
   Attach access token automatically
================================= */
api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem("access_token");

  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

/* ===============================
   REFRESH QUEUE TYPES
================================= */
type QueuedRequest = {
  resolve: (token: string) => void;
  reject: (error: AxiosError) => void;
  config: AxiosRequestConfig & { _retry?: boolean };
};

let isRefreshing = false;
let failedQueue: QueuedRequest[] = [];

const processQueue = (error: AxiosError | null, token: string | null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else if (token) {
      prom.resolve(token);
    }
  });

  failedQueue = [];
};

/* ===============================
   RESPONSE INTERCEPTOR
   Auto refresh + retry
================================= */
api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as AxiosRequestConfig & {
      _retry?: boolean;
    };

    const status = error.response?.status;
    type ErrorResponse = {
      message?: string;
      code?: string;
    };
    const code = (error.response?.data as ErrorResponse | undefined)?.code;

    if (status === 401 && code === "token_expired" && !originalRequest._retry) {
      originalRequest._retry = true;

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({
            resolve: (token: string) => {
              if (originalRequest.headers) {
                originalRequest.headers.Authorization = `Bearer ${token}`;
              }
              resolve(api(originalRequest));
            },
            reject: (err: AxiosError) => reject(err),
            config: originalRequest,
          });
        });
      }

      isRefreshing = true;

      try {
        const refreshResponse = await api.post("/users/refresh");

        const newToken = refreshResponse.data.access_token;

        localStorage.setItem("access_token", newToken);

        processQueue(null, newToken);

        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
        }

        return api(originalRequest);
      } catch (err) {
        processQueue(err as AxiosError, null);
        localStorage.removeItem("access_token");
        window.location.href = "/login";
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  },
);

export default api;
