"use client";

import { useCallback, useEffect, useState } from "react";
import Icons from "@/components/ListProgram/SingleProgram/Icons/icon";
import { ProgramBanner } from "@/components/ListProgram/Banner";
import { getLectureInfoByCode } from "@/apis/user";
import { useParams } from "next/navigation";
import Banner from "@/components/Banner";
import Container from "@/components/Container";

const LectureDetails = () => {
  const { id } = useParams();
  const [lecturerInfo, setLecturerInfo] = useState({
    user: {},
    detail: {},
  });
  const [loading, setLoading] = useState(false);

  const fetchLecturerInfo = useCallback(async (id) => {
    setLoading(true);
    try {
      const res = await getLectureInfoByCode(id);
      setLecturerInfo(res);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLecturerInfo(id);
  }, []);

  return (
    <div className="flex flex-col w-full">
      <Banner
        image="/images/program/banner.jpg"
        className="h-[190px] md:h-[344px]"
        title={"Thông tin giảng viên"}
        description={lecturerInfo.user.name}
      />
      <Container>
        <div className="flex flex-col my-[100px]">
          <div className="flex md:flex-row flex-col justify-between md:gap-[161px] gap-[50px]">
            <div className="md:w-[800px] w-full flex justify-center items-center">
              <img
                src="/images/lectures/lec1.jpg"
                width={632}
                height={576}
                className="md:w-[632px] w-full md:h-[576px] object-cover"
              />
            </div>
            <div className="flex flex-col justify-center items-start w-full">
              <div className="flex flex-col justify-start items-start gap-10 w-full">
                <div className="flex w-full flex-col justify-start items-start gap-6">
                  <h3 className="font-normal md:text-[32px] text-[28px]">
                    {lecturerInfo.user.name}
                  </h3>
                  <h6 className="w-full ">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                    et egestas
                  </h6>
                </div>
                <div className="sm:flex justify-start items-center grid grid-cols-2 w-full md:gap-[60px] gap-[40px]">
                  <Icons
                    image={"/images/icons/details_course/bus.svg"}
                    alt={"bus"}
                    title={"Chuyên ngành đào tạo"}
                    content={"Giảng viên Anh Ngữ"}
                  />
                  <Icons
                    image={"/images/icons/details_course/school.svg"}
                    alt={"school"}
                    title={"Chứng chỉ"}
                    content={"IELTS"}
                  />
                  <Icons
                    image={"/images/icons/details_course/upper.svg"}
                    alt={"arrow"}
                    title={"Kinh nghiệm giảng dạy"}
                    content={"30 năm"}
                  />
                </div>
                <div className="flex flex-col w-full justify-start items-start gap-6">
                  <h3>Achievement</h3>
                  <div className="sm:flex justify-start items-center grid grid-cols-2 w-full md:gap-[60px] gap-[40px]">
                    <Icons
                      image={"/images/icons/details_course/trophy.svg"}
                      alt={"trophy"}
                      title={"Server Trái Đất"}
                      content={"Top 1"}
                    />
                    <Icons
                      image={"/images/icons/details_course/trophy.svg"}
                      alt={"trophy"}
                      title={"Server Trái Đất"}
                      content={"Top 1"}
                    />
                    <Icons
                      image={"/images/icons/details_course/trophy.svg"}
                      alt={"trophy"}
                      title={"Server Trái Đất"}
                      content={"Top 1"}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default LectureDetails;
