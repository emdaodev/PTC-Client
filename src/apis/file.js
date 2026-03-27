const { AuthService } = require("@/utils/request/auth");

export function getFile() {
    return AuthService({
        url: `/files`,
        method: "GET",
    });
}
