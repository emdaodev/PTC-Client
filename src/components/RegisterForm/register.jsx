"use client";

import Image from "next/image";
import { useState } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { validate } from "@/constants/regex";
import { register } from "@/apis/auth";
import TextInput from "../TextInput/input";
import PhenikaaButton from "@/components/Button/button";
import { IconSend } from "@tabler/icons-react";

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    citizenId: "",
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  // const [empCode, setEmpCode] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [code, setCode] = useState("");
  const [errors, setErrors] = useState({});
  const [isChecked, setIsChecked] = useState(false);
  const router = useRouter();

  const handleRegister = async (e) => {
    e.preventDefault();
    const validErrors = validate(formData, confirmPassword, code);
    setErrors(validErrors);
    if (Object.keys(validErrors).length === 0) {
      const data = { ...formData };
      if (isChecked) {
        data.code = code;
      }
      try {
        const res = await register(data);
        toast.success(`${res.user.name} đăng ký tài khoản thành công!`);
        router.push("/login");
      } catch (error) {
        console.log("Error during register", error);
      }
    }
  };

  const handleChangeInput = (e) => {
    const { name, value } = e.target;
    setErrors((prev) => ({ ...prev, [name]: null }));
    if (name === "confirmPassword") {
      setConfirmPassword(value);
    } else if (name === "code") {
      setCode(value);
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const checkEmp = () => {
    setIsChecked(!isChecked);
  };

  return (
    <div className="flex flex-col justify-center items-center bg-white p-[40px] rounded-lg">
      <h3 className="text-orange font-bold mb-6">Đăng ký tài khoản</h3>
      <form onSubmit={handleRegister}>
        <div className="flex flex-col justify-center items-center mb-5 w-full">
          <div className="registerForm grid grid-cols-1 md:grid-cols-2 gap-4 w-[90vw] md:w-[750px]">
            <TextInput
              label="Họ và tên"
              name="name"
              value={formData.name}
              onChange={handleChangeInput}
              error={errors.name}
            />
            <TextInput
              label="CCCD/CMND"
              name="citizenId"
              value={formData.citizenId}
              onChange={handleChangeInput}
              error={errors.citizenId}
            />
            <TextInput
              label="Email"
              name="email"
              value={formData.email}
              onChange={handleChangeInput}
              error={errors.email}
            />
            <TextInput
              label="Số điện thoại"
              name="phone"
              value={formData.phone}
              onChange={handleChangeInput}
              error={errors.phone}
            />
            <TextInput
              label="Mật khẩu"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChangeInput}
              error={errors.password}
            />
            <TextInput
              label="Nhập lại mật khẩu"
              name="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={handleChangeInput}
              error={errors.confirmPassword}
            />
          </div>

          <div className="flex w-full gap-2 justify-start items-center my-4">
            <input
              type="checkbox"
              className="rounded w-4 h-4"
              onChange={checkEmp}
            />
            <h6>Nội bộ Phenikaa</h6>
          </div>

          {isChecked && (
            <div className="w-full justify-start mb-6">
              <TextInput
                label="Mã nhân viên"
                name="code"
                type="text"
                value={code}
                onChange={handleChangeInput}
                error={errors.empCode}
                style={""}
              />
            </div>
          )}
          <PhenikaaButton
            onClick={handleRegister}
            title="Đăng ký"
            type="primary"
            icon={IconSend}
          />
        </div>
      </form>
      <div className="flex items-center gap-2">
        <h6>Nếu bạn đã có tài khoản, vui lòng</h6>
        <Link href="/login">
          <h6 className="text-orange font-bold underline">Đăng nhập</h6>
        </Link>
      </div>
    </div>
  );
};

export default RegisterForm;
