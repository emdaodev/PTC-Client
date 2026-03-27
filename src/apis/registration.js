const { AuthService } = require("@/utils/request/auth");

const queryRegistrations = (params) => {
  return AuthService({
    url: `/registrations`,
    method: "GET",
    params,
  });
};

const createRegistration = (data) => {
  return AuthService({
    url: `/registrations`,
    method: "POST",
    data,
  });
};

const getRById = (id) => {
  return AuthService({
    url: `/registrations/${id}`,
    method: "GET",
  });
};

export { queryRegistrations, createRegistration, getRById };
