const authProvider = {
  user: null,
  loading: true,
  setUser: () => null,
  setLoading: () => Boolean,
  login: () => Promise.resolve,
  logout: () => Promise.resolve,
  isAuthenticated: () => Boolean,
  isTokenExpired: () => Boolean,
};

export { authProvider };
