const { AuthService } = require("@/utils/request/auth");

export function getCenters() {
  return AuthService({
    url: `centers`,
    method: "GET",
  });
}
