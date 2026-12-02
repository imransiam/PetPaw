import axios from 'axios';
import { getAuth } from 'firebase/auth';
import app from '../Firebase/Firebase.config';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

api.interceptors.request.use(async (config) => {
  const auth = getAuth(app);
  if (auth.currentUser) {
    const token = await auth.currentUser.getIdToken();
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
