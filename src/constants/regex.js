const VALID_PHONE_REGEX =
  /^(0|\+84)(3[2-9]|5[689]|7[06-9]|8[1-6]|9[0-46-9])[0-9]{7}$/;

const VALID_CREDENTIAL_REGEX = /^\d{12}$/;

const validate = (formData, confirmPassword, empCode) => {
  const errors = {};

  // Validate identity ID
  if (!formData.citizenId) {
    errors.citizenId = "Yêu cầu CCCD/CMND đầy đủ!";
  } else if (!formData.citizenId.match(VALID_CREDENTIAL_REGEX)) {
    errors.citizenId = "CCCD/CMND không hợp lệ!";
  }
  // Validate name
  if (!formData.name) errors.name = "Yêu cầu nhập Họ và Tên!";

  // Validate email
  if (!formData.email) errors.email = "Yêu cầu nhập Email!";

  // Validate phone
  if (!formData.phone) {
    errors.phone = "Yêu cầu nhập Số điện thoại!";
  } else if (!formData.phone.match(VALID_PHONE_REGEX)) {
    errors.phone = "Số điện thoại không hợp lệ!";
  }
  // Validate password
  if (!formData.password) errors.password = "Yêu cầu nhập Mật khẩu!";

  // Validate confirm password
  if (!confirmPassword) {
    errors.confirmPassword = "Yêu cầu nhập lại Mật khẩu!";
  } else if (formData.password !== confirmPassword) {
    errors.confirmPassword = "Mật khẩu không khớp!";
  }

  // if (!empCode) {
  //   errors.empCode = "Yêu cầu nhập mã nhân viên!";
  // }
  return errors;
};

export { validate, VALID_CREDENTIAL_REGEX, VALID_PHONE_REGEX };
