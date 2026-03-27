"use client";

import { authProvider } from "@/constants/provider";
import {
  getAccessToken,
  setAccessToken,
  removeAccessToken,
  getRefreshToken,
  getUserData,
  setUserData,
  removeUserData,
  setRefreshToken,
  removeRefreshToken,
} from "@/utils/localStorage";
import { login, logout, refreshTokens } from "@/apis/auth";
import { useRouter } from "next/navigation";
import { createContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getMyAccount } from "@/apis/account";
import { isExpired } from "@/utils/time";

const AuthContext = createContext(authProvider);

const AuthProvider = ({ children }) => {
  const [loading, setLoading] = useState(authProvider.loading);
  const [user, setUser] = useState(authProvider.user);
  const router = useRouter();

  useEffect(() => {
    const storedAccessToken = getAccessToken();
    const storedRefreshToken = getRefreshToken();

    const initAuth = async () => {
      setLoading(true);
      if (
        !storedAccessToken ||
        !storedRefreshToken ||
        isExpired(storedRefreshToken)
      ) {
        removeUserData();
        removeAccessToken();
        removeRefreshToken();
        setLoading(false);
      } else {
        try {
          const res = await getMyAccount();
          setUser(res);
        } catch (error) {
        } finally {
          setLoading(false);
        }
      }
    };
    initAuth();
  }, []);

  const handleLogin = async (data) => {
    try {
      const res = await login(data);
      const { tokens, user } = res;
      const { access, refresh } = tokens;
      setUser(user);
      toast.success(`Chào mừng ${user.name} đến với hệ thống!`);
      setUserData(user);
      setAccessToken(access.token);
      setRefreshToken(refresh.token);
      router.push("/");
    } catch (error) {
      console.log(error);
    }
  };

  const handleLogout = async () => {
    const storedRefreshToken = getRefreshToken();
    if (storedRefreshToken) {
      try {
        await logout({
          refreshToken: getRefreshToken(),
        }).then(() => {
          toast.success("Đăng xuất thành công!");
          router.push("/login");
          setUser(null);
          removeUserData();
          removeAccessToken();
          removeRefreshToken();
        });
      } catch (error) {
        console.error(error);
      }
    } else {
      toast.success("Đăng xuất thành công!");
      router.push("/login");
      removeUserData();
      removeAccessToken();
      removeRefreshToken();
    }
  };

  const values = {
    user,
    loading,
    setUser,
    setLoading,
    login: handleLogin,
    logout: handleLogout,
  };

  return <AuthContext.Provider value={values}>{children}</AuthContext.Provider>;
};

export { AuthContext, AuthProvider };
