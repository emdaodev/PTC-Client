import React from "react";
import PhenikaaButton from "@/components/Button/button";
import { IconArrowRight } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import Container from "@/components/Container";

export const ProgramSections = ({ courses }) => {
  const router = useRouter();
  const { user } = useAuth();
  const handleGoToProgram = () => {
    router.push("/program");
  };

  const goToRegistration = (programId, categoryId) => {
    router.push(
      `${
        user
          ? `/registration?course=${programId}&category=${categoryId}&tab=register`
          : `login`
      }`
    );
  };

  const formatTitle = (title) => {
    if (title.length > 30) {
      return title.slice(0, 30) + "...";
    }
    return title;
  };

  return (
    <div className="md:py-[100px] py-[50px] bg-white text-white justify-center items-center">
      <Container>
        <div className="flex flex-col md:grid md:grid-cols-4 w-full">
          <div className="flex flex-col bg-indigo justify-center items-start px-8 py-7 md:gap-10 w-full md:h-[460px]">
            <div className="flex flex-col justify-start items-start gap-1 w-full">
              <h3 className="text-black leading-tight">Khoá học nổi bật</h3>
            </div>
            <h6 className="text-black my-[28px] md:my-0 ">
              Chào mừng bạn đến với Trung tâm Đào tạo theo nhu cầu xã hội
              Phenikaa, nơi cung cấp những khóa học chất lượng cao nhằm đáp ứng
              nhu cầu học tập và phát triển kỹ năng của bạn
            </h6>
            <PhenikaaButton
              onClick={handleGoToProgram}
              title="Xem khoá đào tạo"
              type="primary"
              icon={IconArrowRight}
            />
          </div>

          {courses?.map((course, index) => (
            <div
              className="flex flex-wrap justify-end w-full h-[460px]"
              style={{
                backgroundImage: `url(${
                  course.avatar?.path
                    ? course.avatar?.path
                    : "/images/section/sec1.jpg"
                })`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
              key={index}
            >
              <div className="flex flex-col p-8 bg-gradient-to-b from-customDark via-customMid to-customEnd justify-end items-start gap-3 w-full">
                <h4 className="font-bold truncate overflow-hidden text-ellipsis whitespace-nowrap">
                  {formatTitle(course.name)}
                </h4>
                <p
                  className="multiline w-full overflow-hidden text-ellipsis display-box"
                  style={{
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                  }}
                >
                  {course.description}
                </p>
                <PhenikaaButton
                  onClick={() =>
                    goToRegistration(course.id, course.category.id)
                  }
                  title="Đăng ký ngay"
                  icon={IconArrowRight}
                  type="no_border"
                />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};
