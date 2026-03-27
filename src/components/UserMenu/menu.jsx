import React, { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import useGetParams from "@/hooks/useGetParams";

const Menu = ({ logout }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const tabParam = useGetParams("tab");
  const router = useRouter();
  const pathName = usePathname();

  const handleMenuClick = (tab) => {
    router.push(`/profile?tab=${tab}`);
    setMenuOpen(false);
  };

  const handleLogout = () => {
    setMenuOpen(false);
    logout();
  };

  // Close menu after redirect or reload page
  useEffect(() => {
    setMenuOpen(false);
  }, [pathName, tabParam]);

  return (
    <div className="relative group">
      <Image
        src="/images/avatar2.jpg"
        width={51}
        height={51}
        className="w-[51px] h-[51px] rounded-full"
        alt="avatar"
      />

      <div className="absolute -left-20 top-full w-[210px] text-white invisible group-hover:visible">
        <div className="flex flex-col cursor-pointer bg-primary mt-1">
          <div
            className={`${
              tabParam === "info" && "text-orange"
            } hover:text-orange`}
            onClick={() => handleMenuClick("info")}
          >
            <h6 className={`font-normal border-b pb-3 pt-5 mx-5`}>
              Thông tin cá nhân
            </h6>
          </div>

          <div
            className="hover:text-orange"
            onClick={() => handleMenuClick("profile")}
          >
            <h6
              className={`font-normal border-b py-3 mx-5 ${
                tabParam === "profile" && "text-orange"
              } `}
            >
              Hồ sơ cá nhân
            </h6>
          </div>

          <div
            className="hover:text-orange"
            onClick={() => handleMenuClick("course")}
          >
            <h6
              className={`font-normal border-b py-3 mx-5 ${
                tabParam === "course" && "text-orange"
              }`}
            >
              Khoá học của tôi
            </h6>
          </div>

          <div
            className="hover:text-orange"
            onClick={() => handleMenuClick("certificate")}
          >
            <h6
              className={` font-normal border-b py-3 mx-5 ${
                tabParam === "certificate" && "text-orange"
              }`}
            >
              Thi chứng chỉ
            </h6>
          </div>

          <div className="hover:text-orange" onClick={handleLogout}>
            <h6 className=" font-normal py-3 mx-5">Đăng xuất</h6>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;
