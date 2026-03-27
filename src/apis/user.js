import { AuthService } from "@/utils/request/auth";
import { HttpService } from "@/utils/request/http";

export function updateUser(data) {
  return AuthService({
    url: "/my-account",
    method: "PATCH",
    data,
  });
}

export function getUserInfo() {
  return AuthService({
    url: "/my-account",
    method: "GET",
  });
}

export function getLectureInfoByCode(code) {
  return HttpService({
    url: `/users/${code}`,
    method: "GET",
  });
}

export function getLectures(params) {
  return HttpService({
    url: `/users`,
    method: "GET",
    params
  });
}