import React from "react";
import Paying from "@/components/Certificate/Paying/page";
import RegisterBanner from "@/components/ListProgram/SingleProgram/Register/RegisterBanner";
import Progress from "@/components/Progress/progress";

const Page = () => {
  return (
    <div className="flex flex-col items-center">
      <RegisterBanner
        title={`Trao trọn niềm tin gửi gắm tương lai`}
        description={"Đăng ký thi chứng chỉ"}
      />
      <div className="flex flex-col px-3 sm:px-5 md:px-[50px] mb-48">
        <div className="flex justify-center">
          <Progress />
        </div>
        <Paying />
      </div>
    </div>
  );
};

export default Page;
