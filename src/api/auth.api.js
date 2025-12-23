import api from "./axios";

export const loginWithEmail = (data) =>
  api.post("/auth/login", data);

export const loginWithPhone = (data) =>
  api.post("/auth/login", data);

export const verifyOtp = (data) =>
  api.post("/auth/verify-otp", data);
