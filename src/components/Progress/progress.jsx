import Image from "next/image";
import React from "react";
import steps from "@/constants/step";

const Progress = ({ currentStep, type = false }) => {
  return (
    <div className="flex flex-col items-center w-full px-4">
      <div className="flex flex-col md:flex-row justify-center items-center">
        {steps.map((step, index) => (
          <div
            key={step.id}
            className={`${
              currentStep !== step.id && "hidden md:flex "
            } flex flex-col md:flex-row items-center `}
          >
            {index > 0 && (
              <div
                className={`w-[40px] md:w-[300px] border ${
                  currentStep > index ? "border-primary" : "border-gray-300"
                } md:mx-10 hidden md:flex `}
              />
            )}
            <div className={`flex items-center ${step.className}`}>
              <div
                className={`flex justify-center items-center size-[80px] md:size-[100px] rounded-[40px] sm:rounded-[64px] border-2 ${
                  currentStep >= step.id ? "border-primary" : "border-gray-400"
                }`}
              >
                <Image
                  width={28}
                  height={29}
                  className="w-[28px] h-[29px] "
                  alt="info"
                  src={currentStep >= step.id ? step.icon : step.blurIcon}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex w-full md:justify-between items-center  md:mb-[80px] my-[20px]">
        {steps.map((step) => (
          <div
            key={step.id}
            className={`${
              currentStep !== step.id && "hidden md:flex"
            } flex flex-col items-center w-full md:w-auto`}
          >
            <div
              className={`flex flex-col justify-center items-center gap-3 ${
                currentStep >= step.id ? "text-primary" : "text-gray-400"
              }`}
            >
              <h5 className="font-bold ">
                {type && step.id === 2 ? "Chọn chứng chỉ " : step.label}
              </h5>
              <h6 className="font-normal text-center">{step.description}</h6>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Progress;
