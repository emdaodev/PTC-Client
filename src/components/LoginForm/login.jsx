"use client";

import { useContext } from "react";
import Link from "next/link";
import { AuthContext } from "@/context/authContext";
import { IconLogin } from "@tabler/icons-react";
import { useFormik } from "formik";
import * as Yup from "yup";

const LoginForm = () => {
  const { login } = useContext(AuthContext);

  const validationSchema = Yup.object({
    identifier: Yup.string()
      .required("Vui lòng nhập email hoặc CCCD")
      .test(
        "is-valid-identifier",
        "Vui lòng nhập một email hợp lệ hoặc CCCD gồm 9-12 chữ số",
        (value) =>
          /^[0-9]{9,12}$/.test(value) ||
          /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value)
      ),
    password: Yup.string()
      .required("Vui lòng nhập mật khẩu")
      .min(7, "Mật khẩu phải lớn hơn 6 ký tự")
      .matches(/[a-z]/, "Mật khẩu phải chứa ít nhất 1 chữ thường")
      .matches(/\d/, "Mật khẩu phải chứa ít nhất 1 số"),
  });

  const formik = useFormik({
    initialValues: {
      identifier: "",
      password: "",
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      login(values);
    },
  });

  return (
    <div
      className="flex flex-col justify-center items-center w-full min-h-[856px]"
      style={{
        backgroundImage: "url(/images/auth/background.jpg)",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="flex flex-col w-full md:w-auto">
        <div className="flex flex-col items-center bg-white w-full p-5 md:p-[50px] rounded-lg">
          <h3 className="text-orange font-bold mb-6">Đăng nhập</h3>
          <form
            onSubmit={formik.handleSubmit}
            className="flex flex-col w-full gap-4 mb-5"
          >
            <div className="flex flex-col w-full bg-red-400">
              <input
                type="text"
                placeholder="Email/CCCD"
                value={formik.values.identifier}
                name="identifier"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="px-4 py-3 w-full md:w-[580px] rounded border border-primary text-base font-normal  bg-opacity-60"
              />
              {formik.touched.identifier && formik.errors.identifier ? (
                <div className="text-red-500 text-sm mt-1">
                  {formik.errors.identifier}
                </div>
              ) : null}
            </div>
            <div className="flex flex-col w-full">
              <input
                autoComplete="true"
                type="password"
                placeholder="Mật khẩu"
                value={formik.values.password}
                name="password"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="px-4 py-3 w-full md:w-[580px] rounded border border-primary text-base font-normal bg-opacity-60"
              />
              {formik.touched.password && formik.errors.password ? (
                <div className="text-red-500 text-sm mt-1">
                  {formik.errors.password}
                </div>
              ) : null}
            </div>
            <div className="flex justify-center items-center ">
              <button
                type="submit"
                className="px-5 py-3 rounded flex justify-center items-center  text-white bg-primary hover:bg-hoverPrimary"
              >
                <h6 className="mr-2">Đăng nhập</h6>
                <IconLogin size={16} stroke={1} />
              </button>
            </div>
          </form>
          <div className="flex flex-col md:flex-row items-center gap-2">
            <h6 className="font-normal">Nếu bạn chưa có tài khoản, vui lòng</h6>
            <Link href="/register">
              <h6 className="text-orange font-bold underline tracking-wide">
                Đăng ký
              </h6>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
