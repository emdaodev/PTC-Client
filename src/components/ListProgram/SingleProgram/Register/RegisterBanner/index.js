import React from "react";

const RegisterBanner = ({ title, description }) => {
  return (
    <div className="w-full flex justify-center items-center">
      <div className="flex flex-col w-full">
        <div
          className="w-full h-[190px] md:h-[344px]"
          style={{
            backgroundImage: "url(/images/certificate/banner.jpg)",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="flex flex-col w-full h-full justify-center items-center bg-primary bg-opacity-60 backdrop-blur-none">
            <div className="flex flex-col w-full justify-center items-center my-[60px] md:my-[100px]">
              <div className="flex justify-center items-center">
                <div className="flex flex-col justify-center items-center gap-3 text-white">
                  <h3 className="font-normal text-[16px] md:text-[32px]">
                    {title}
                  </h3>
                  <h3 className="text-orange text-[34px] md:text-[60px]">
                    {description}
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterBanner;
