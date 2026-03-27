const { AuthService } = require("@/utils/request/auth");

const getMyAccount = () => {
  return AuthService({
    url: `/my-account`,
    method: "GET",
  });
};

const updateProfile = (data) => {
  return AuthService({
    url: `/my-account`,
    method: "PATCH",
    data,
  });
};

const updatePassword = (data) => {
  return AuthService({
    url: `/my-account/update-password`,
    method: "PATCH",
    data,
  });
};

export { getMyAccount, updateProfile, updatePassword };
