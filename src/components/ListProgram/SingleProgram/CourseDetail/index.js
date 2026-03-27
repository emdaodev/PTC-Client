"use client";

import PhenikaaButton from "@/components/Button/button";
import { fakeCourseDetail } from "@/constants/data/data";
import { IconArrowRight } from "@tabler/icons-react";

const CourseDetail = () => {
  return (
    <div className="flex flex-col w-full">
      <div
        className="relative flex md:h-full justify-center items-center"
        style={{
          backgroundImage: "url(/images/program-detail/payment.jpg)",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="flex w-full justify-center items-center bg-black bg-opacity-60 backdrop-blur-sm">
          <div className="flex flex-col md:flex-row justify-center py-[40px] md:py-[100px] md:px-[100px] px-5">
            <div className="flex flex-col md:w-2/5 justify-start items-start text-white ">
              <h2 className="text-base md:text-[22px] font-normal mb-1">
                {fakeCourseDetail.title}
              </h2>
              <h2 className="text-orange">{fakeCourseDetail.name}</h2>
              <h4 className="not-italic font-roboto font-normal md:mt-6">
                {fakeCourseDetail.script}
              </h4>
            </div>

            <div className="flex flex-col md:w-[60%] justify-start items-start gap-[60px] mt-5 md:mt-0 md:ml-10">
              <div className="text-container flex flex-col justify-start items-start text-white">
                <ul className="list-disc ml-4 mb-5 md:mb-[60px]">
                  <li>
                    <h4 className="not-italic font-roboto font-normal">
                      {fakeCourseDetail.content}
                    </h4>
                  </li>
                  <li className="my-5">
                    <h4 className="not-italic font-roboto font-normal">
                      {fakeCourseDetail.content2}
                    </h4>
                  </li>
                  <li>
                    <h4 className="not-italic font-roboto font-normal">
                      {fakeCourseDetail.content3}
                    </h4>
                  </li>
                </ul>
                <PhenikaaButton
                  title="Xem thêm"
                  type="secondary"
                  icon={IconArrowRight}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
