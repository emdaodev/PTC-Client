import { AuthService } from "@/utils/request/auth";

export function queryCourses(params) {
  return AuthService({
    url: `/courses`,
    method: "get",
    params,
  });
}

export function getCourseById(id) {
  return AuthService({
    url: `/courses/${id}`,
    method: "get",
  });
}
