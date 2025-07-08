import axios from "axios";
import store from "@/store";

export const baseURL = import.meta.env.VITE_APP_ROOT_API;

export default () => {
  const API = axios.create({
    baseURL,
    headers: {
      Authorization: `Bearer ${store.state.authentication.token}`,
      Userid: store.state.authentication.user?.id,
    },
  });

  API.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        store.dispatch("setUser", null);
        store.dispatch("setToken", null);
        window.location.href = '/login';
      }
      return Promise.reject(error);
    }
  );


  return API;
};
