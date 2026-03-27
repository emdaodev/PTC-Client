import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import React from "react";
import Container from "@/components/Container";

const Introduction = ({ dataLesson, studyTime }) => {
  const [toggle, setToggle] = useState({});
  const handleToggle = (id) => {
    setToggle((prevChoice) => ({
      ...prevChoice,
      [id]: !prevChoice[id],
    }));
  };

  return (
    <div className="flex py-[100px] justify-center items-center w-full">
      <Container>
        <div className="flex w-full justify-between">
          <div className="flex flex-col md:pt-9 mr-10 w-1/2">
            <div className="flex flex-col justify-start items-start">
              <h3 className="text-orange">
                Lộ trình đào tạo rõ ràng và nhanh chóng
              </h3>
            </div>

            <div className="flex flex-col justify-start items-start gap-5 w-full ">
              <h3 className="md:mt-[50px]">Danh sách bài học</h3>
              <div className="flex flex-col justify-start items-start md:mt-5">
                {dataLesson.map((program, index) => (
                  <React.Fragment key={program.id}>
                    <div
                      className="flex px-8 py-3 w-full md:h-14 min:h-[50px] justify-between
                          items-center cursor-pointer hover:bg-slate-100"
                      onClick={() => handleToggle(program.id)}
                    >
                      <div className="flex justify-start items-center gap-3">
                        <h6 className="text-black">{index + 1}</h6>
                        <div className="flex w-8 h-8 justify-center items-center">
                          <Image
                            src="/images/icons/details_course/book.svg"
                            className="w-3.5 h-[17.50px]"
                            width={14}
                            height={17.5}
                            alt="course"
                          />
                        </div>
                        <h5
                          className={`text-sm md:text-[22px] text-black font-normal`}
                        >
                          {program.name}
                        </h5>
                      </div>
                      <Image
                        src="/images/icons/details_course/up-arrow.svg"
                        className="w-[10px] h-[5px]"
                        width={10}
                        height={5}
                        alt="arrow"
                      />
                    </div>
                    {program.id !== dataLesson[dataLesson.length - 1].id && (
                      <Image
                        src="/images/icons/details_course/border-2.svg"
                        className="my-2 w-full h-1"
                        width={817}
                        height={4}
                        alt="border"
                      />
                    )}

                    {toggle[program.id] && (
                      <div className="flex flex-col justify-center items-center w-full md:items-start gap-4 md:px-[70px] py-3 bg-white ">
                        <h6 className="">
                          {program.description || "Chưa có thông tin "}
                        </h6>
                        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 w-full">
                          <div className="flex justify-start items-center gap-5">
                            <Image
                              width={70}
                              height={70}
                              className="size-[70px] rounded-full"
                              src="/images/avatar.jpg"
                              alt="avatar"
                            />
                            <div className="flex flex-col justify-start items-start gap-2">
                              <h6 className="font-semibold text">Giảng viên</h6>
                              <h6 className="">{program.lecturers[0].name}</h6>
                            </div>
                          </div>
                          <h6 className="">Thời gian học: {studyTime} tuần</h6>
                        </div>
                      </div>
                    )}
                  </React.Fragment>
                ))}
                {dataLesson.length === 0 && <div>Chưa có bài học</div>}
              </div>
            </div>
          </div>
          {/* Part 2 */}
          <div className="w-1/2">
            <Image
              src="/images/program-detail/list-lesson.jpg"
              width={700}
              height={920}
              className="w-full h-[920px] object-cover"
              alt="Background Image"
            />
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Introduction;
