export const isExpired = (exp) => {
  const now = Date.now();
  return exp * 1000 < now;
};
