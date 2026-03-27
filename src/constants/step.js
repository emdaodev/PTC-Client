const steps = [
  {
    id: 1,
    label: "Thông tin người dùng",
    description: "Kiểm tra lại chính xác thông tin cá nhân của bạn",
    icon: "/images/icons/register/info.svg",
    blurIcon: "/images/icons/register/info.svg",
  },
  {
    id: 2,
    label: "Chọn khoá học",
    description: "Lựa chọn khoá học phù hợp với bạn",
    icon: "/images/icons/register/course.svg",
    blurIcon: "/images/icons/register/blur-course.svg",
    className: "course-selection-step"
  },
  {
    id: 3,
    label: "Xác nhận & Thanh toán",
    description: "Xác nhận các thông tin bạn đã đăng ký & thanh toán",
    icon: "/images/icons/register/purchase.svg",
    blurIcon: "/images/icons/register/blur-purchase.svg",

  },
];

export const tabStepMap = {
  info: 1,
  register: 2,
  confirm: 3,
  paying: 4,
};
 
export const stepTabMap = {
  1: "info",
  2: "register",
  3: "confirm",
  4: "paying",
};

export default steps;
