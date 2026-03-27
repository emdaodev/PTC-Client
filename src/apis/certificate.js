const { AuthService } = require("@/utils/request/auth");

const createCertificate = (data) => {
  return AuthService({
    url: `/certificates`,
    method: "POST",
    data,
  });
};

const getCertificateById = (id) => {
  return AuthService({
    url: `/certificates/${id}`,
    method: "GET",
  });
};

const getCertificates = () => {
  return AuthService({
    url: `/certificates`,
    method: "GET",
  });
};

const uploadFile = (data) => {
  return AuthService({
    url: `/files`,
    method: "POST",
    data,
  });
};

export { createCertificate, uploadFile, getCertificateById, getCertificates };
