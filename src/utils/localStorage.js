import { authEndpoint } from "@/constants/auth";

//Access Token
export function getAccessToken() {
  return window.localStorage.getItem(authEndpoint.storageTokenKeyName);
}

export function setAccessToken(token) {
  window.localStorage.setItem(authEndpoint.storageTokenKeyName, token);
}

export function removeAccessToken() {
  window.localStorage.removeItem(authEndpoint.storageTokenKeyName);
}

// Refresh Token
export function getRefreshToken() {
  return window.localStorage.getItem(authEndpoint.onTokenExpiration);
}

export function setRefreshToken(token) {
  window.localStorage.setItem(authEndpoint.onTokenExpiration, token);
}

export function removeRefreshToken() {
  window.localStorage.removeItem(authEndpoint.onTokenExpiration);
}

// User Data
export function getUserData() {
  const data = window.localStorage.getItem(authEndpoint.userData);
  return data ? JSON.parse(data) : null;
}

export function setUserData(data) {
  window.localStorage.setItem(authEndpoint.userData, JSON.stringify(data));
}

export function removeUserData() {
  window.localStorage.removeItem(authEndpoint.userData);
}
