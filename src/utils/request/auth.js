import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { refreshTokens } from "@/apis/auth";
import { isExpired } from "@/utils/time";
import {
  getAccessToken,
  getRefreshToken,
  setAccessToken,
  setRefreshToken,
  removeUserData,
  removeAccessToken,
  removeRefreshToken,
} from "@/utils/localStorage"; // Use correct import path
import { toast } from "react-hot-toast";

export const AuthService = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL + "/api",
  timeout: 5000,
});

AuthService.interceptors.request.use(
  async (config) => {
    // Lấy refresh token từ LS
    const refreshToken = getRefreshToken();

    // Kiểm tra xem refresh token có hết hạn chưa
    if (refreshToken) {
      let expRefreshToken = jwtDecode(refreshToken).exp;

      // Nếu refresh token chưa hết hạn
      if (!isExpired(expRefreshToken)) {
        const accessToken = getAccessToken();

        // Kiểm tra xem access token có hết hạn chưa
        let dateTimeExpToken = jwtDecode(accessToken).exp;
        if (isExpired(dateTimeExpToken)) {
          // Nếu access token hết hạn thì gọi API refresh token
          await refreshTokens({
            refreshToken,
          }).then((res) => {
            setAccessToken(res.access.token);
            setRefreshToken(res.refresh.token);
          });
        }

        config.headers.Authorization = "Bearer " + getAccessToken();
      }
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

AuthService.interceptors.response.use(
  (response) => {
    return response.data;
  },
  async (error) => {
    if (error.response?.status === 401) {
      removeUserData();
      removeAccessToken();
      removeRefreshToken();
      toast.error("Session expired. Please log in again.");
      window.location.href = "/login";
    } else {
      toast.error(error.response?.data?.message || "Network Error");
    }
    return Promise.reject(error);
  }
);
