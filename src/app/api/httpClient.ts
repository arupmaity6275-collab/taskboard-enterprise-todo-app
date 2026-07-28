import axios from 'axios';
import { env } from '@/app/config/env.config';

/**
 * Preconfigured Axios instance. Currently unused by the dummy Repository
 * implementations, but every Repository is written against this client so
 * that switching `env.useDummyData` to false and pointing this at a real
 * API requires no changes to Services, Query hooks, or components.
 */
export const httpClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 10_000,
  headers: {
    'Content-Type': 'application/json',
  },
});

httpClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
    }
    return Promise.reject(error);
  },
);
