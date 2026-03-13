import axios from "axios";

const API = axios.create({
  baseURL: "https://unaustere-inorganically-ronin.ngrok-free.dev/api",
});

API.interceptors.request.use((req) => {
  if (global.token) {
    req.headers.Authorization = `Bearer ${global.token}`;
  }
  return req;
});

export default API;
