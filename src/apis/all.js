const { AuthService } = require("@/utils/request/auth");

const allCategory = () => {
  return AuthService({
    url: `/all/category`,
    method: "GET",
  });
};

const allCourseByCategory = (id) => {
  return AuthService({
    url: `/all/course/${id}`,
    method: "GET",
  });
};

export { allCategory, allCourseByCategory };
