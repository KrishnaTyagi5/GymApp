
import axios from 'axios';
import {getAccessToken} from './authStorage';

export const BASE_URL = 'https://gymweb-api.onrender.com';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Automatically attach the saved access token to API requests.
api.interceptors.request.use(
  async config => {
    const accessToken = await getAccessToken();

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  },
  error => {
    return Promise.reject(error);
  },
);

export default api;
