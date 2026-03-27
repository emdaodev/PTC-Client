import { AuthService } from "@/utils/request/auth";

const { HttpService } = require("@/utils/request/http");

export function register(data) {
  return HttpService({
    url: `/auth/register`,
    method: "POST",
    data,
  });
}

export function login(data) {
  return HttpService({
    url: "/auth/login",
    method: "POST",
    data,
  });
}

export function logout(data) {
  return HttpService({
    url: "/auth/logout",
    method: "POST",
    data,
  });
}

export function refreshTokens(data) {
  return HttpService({
    url: "/auth/refresh-tokens",
    method: "POST",
    data,
  });
}

export function forgotPassword(data) {
  return HttpService({
    url: `/auth/forgot-password`,
    method: "POST",
    data,
  });
}

export function resetPassword(data, accessToken) {
  return HttpService({
    url: `/auth/reset-password?token${accessToken}`,
    method: "POST",
    data,
  });
}
