import axios, { isAxiosError } from "axios";
import { toast } from "react-toastify";
import {
  getTokenFromLocalStorage,
  removeTokenToLocalStorage,
} from "../helpers/localstorage.helper";
import { store } from "../store/store";
import { logout } from "../store/user/userSlice";

export const instance = axios.create({
  baseURL: "https://budget-tracker-nl-api.vercel.app/api",
});

instance.interceptors.request.use((config) => {
  const token = getTokenFromLocalStorage();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

instance.interceptors.response.use(undefined, (error: unknown) => {
  const isExpiredSession =
    isAxiosError(error) &&
    error.response?.status === 401 &&
    getTokenFromLocalStorage();

  if (isExpiredSession) {
    removeTokenToLocalStorage("token");
    store.dispatch(logout());
    toast.error("Your session has expired. Please log in again.");
  }

  return Promise.reject(error);
});
