"use client";
import RegisterForm from "@/components/RegisterForm/register";

const RegisterPage = () => {
  return (
    <div className="flex flex-col items-center">
      <div
        className="flex flex-col w-full min-h-[683px]"
        style={{
          backgroundImage: "url(/images/auth/background.jpg)",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="flex flex-col w-full h-full justify-center items-center bg-lightBlue backdrop-blur-sm bg-opacity-70 py-[100px]">
          <RegisterForm />
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
