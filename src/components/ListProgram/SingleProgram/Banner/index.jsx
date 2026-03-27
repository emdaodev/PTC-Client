import Image from "next/image";
import Link from "next/link";
import { convertDateTimeString } from "@/utils/config/convert-data";
import { LEVEL } from "@/constants/level";
import PhenikaaButton from "@/components/Button/button";
import { IconArrowRight } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { convertMoney } from "@/utils/convert";
import Container from "@/components/Container";

const Banner = ({
  title,
  programId,
  description,
  bgImage,
  categoryName,
  level,
  price,
  timeStudy,
  registerDate,
  user,
  startDate,
  categoryId,
}) => {
  const router = useRouter();
  const goToProgram = () => {
    router.push(`/program`);
  };
  const goToRegister = () => {
    user
      ? router.push(
          `/registration?course=${programId}&category=${categoryId}&tab=register`
        )
      : router.push("/login");
  };

  return (
    <div className="flex flex-col w-full justify-center items-center">
      <div
        className="w-full flex justify-center items-center bg-primary"
        style={{
          backgroundImage: bgImage
            ? `url(${bgImage})`
            : "url(/images/program-detail/default.png)",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
          zIndex:"-1"
        }}
      >
        <div className="flex md:flex-row flex-col w-full justify-center items-center bg-black bg-opacity-60 backdrop-blur-sm">
         <Container>
            <div className="flex w-full justify-center items-center md:my-[100px] my-10">
              <div
                className="flex flex-col w-full justify-center items-center text-center md:gap-[60px]
               gap-10"
              >
                <div className="flex flex-col gap-3 text-white w-full">
                  <h3 className="font-normal leading-normal md:text-[32px] text-base">
                    Chương trình học
                  </h3>
                  <h2 className="text-orange">{title}</h2>
                </div>
  
                <h6 className="w-full text-white ">{description}</h6>
  
                <div className="grid grid-cols-2 md:grid-cols-6 w-full gap-y-6 gap-x-3 md:gap-x-0">
                  <div className="flex w-full items-center md:justify-between">
                    <div className="flex items-center">
                      <div className="flex w-[50px] flex-col items-center">
                        <Image
                          className="size-[32px]"
                          src="/images/icons/details_course/category.svg"
                          width={31.12}
                          height={30.14}
                          alt="icons"
                        />
                      </div>
                      <div className="flex flex-col flex-1 items-start md:ml-2 ">
                        <h6 className="text-indigo md:text-sm text-xs">
                          Chuyên mục
                        </h6>
                        <h2 className="text-indigo text-nowrap md:leading-6 md:text-[22px] mt-1 text-xs">
                          {categoryName}
                        </h2>
                      </div>
                    </div>
                    <Image
                      src="/images/icons/details_course/border.svg"
                      className="w-[2px] h-[20px] hidden md:block"
                      width={2}
                      height={20}
                      alt="border"
                    />
                  </div>
                  <div className="flex items-center md:ml-10 md:justify-between">
                    <div className="flex items-center">
                      <div className="flex w-[50px] flex-col items-center">
                        <Image
                          className="w-[31.12px] h-[30.14px]"
                          src="/images/icons/details_course/levels.svg"
                          width={31.12}
                          height={30.14}
                          alt="icons"
                        />
                      </div>
                      <div className="flex flex-col items-start md:ml-2">
                        <h6 className="text-indigo md:text-sm text-xs">Cấp độ</h6>
                        <h2 className="text-indigo text-start md:leading-6 md:text-[22px] mt-1 text-xs">
                          {LEVEL[level]}
                        </h2>
                      </div>
                    </div>
                    <Image
                      src="/images/icons/details_course/border.svg"
                      className="md:mr-10 w-[2px] h-[20px] hidden md:block"
                      width={2}
                      height={20}
                      alt="border"
                    />
                  </div>
  
                  <div className="flex items-center  md:justify-between">
                    <div className="flex items-center">
                      <div className="flex w-[50px] flex-col items-center">
                        <Image
                          className="w-[31.12px] h-[30.14px]"
                          src="/images/icons/details_course/price.svg"
                          width={31.12}
                          height={30.14}
                          alt="icons"
                        />
                      </div>
                      <div className="flex flex-col items-start md:ml-2">
                        <h6 className="text-indigo md:text-sm text-xs">
                          Giá tiền
                        </h6>
                        <h2 className="text-indigo text-start md:leading-6 md:text-[22px] mt-1 text-xs">
                          {convertMoney(price)} VNĐ
                        </h2>
                      </div>
                    </div>
                    <Image
                      src="/images/icons/details_course/border.svg"
                      className=" w-[2px] h-[20px] hidden md:block"
                      width={2}
                      height={20}
                      alt="border"
                    />
                  </div>
                  <div className="flex md:ml-10 items-center md:justify-between">
                    <div className="flex items-center">
                      <div className="flex w-[50px] flex-col items-center">
                        <Image
                          className="w-[31.12px] h-[30.14px]"
                          src="/images/icons/details_course/study.svg"
                          width={31.12}
                          height={30.14}
                          alt="icons"
                        />
                      </div>
                      <div className=" flex flex-col items-start md:ml-2">
                        <h6 className="text-indigo md:text-sm text-xs">
                          Thời gian học
                        </h6>
                        <h2 className="text-indigo text-start md:leading-6 md:text-[22px] mt-1 text-xs">
                          {timeStudy} tuần
                        </h2>
                      </div>
                    </div>
                    <Image
                      src="/images/icons/details_course/border.svg"
                      className="w-[2px] h-[20px] hidden md:block"
                      width={2}
                      height={20}
                      alt="border"
                    />
                  </div>
  
                  <div className="flex md:ml-10 items-center md:justify-between">
                    <div className="flex items-center">
                      <div className="w-[50px] flex flex-col justify-center items-center gap-2.5">
                        <Image
                          className="w-[31.12px] h-[30.14px]"
                          src="/images/icons/details_course/time_apply.svg"
                          width={31.12}
                          height={30.14}
                          alt="icons"
                        />
                      </div>
                      <div className=" flex flex-col justify-start items-start gap-1">
                        <h6 className="text-indigo md:text-sm text-xs">
                          Hạn đăng ký
                        </h6>
                        <h2 className="text-indigo text-start md:leading-6 md:text-[22px] mt-1 text-xs">
                          {convertDateTimeString(registerDate)}
                        </h2>
                      </div>
                    </div>
                  </div>
                  <div className="flex w-full items-center">
                    <Image
                      src="/images/icons/details_course/border.svg"
                      className=" w-[2px] h-[20px] hidden md:block"
                      width={2}
                      height={20}
                      alt="border"
                    />
                    <div className="flex items-center md:ml-10">
                      <div className="w-[50px] flex flex-col justify-center items-center gap-2.5">
                        <Image
                          className="w-[31.12px] h-[30.14px]"
                          src="/images/icons/details_course/time_start.svg"
                          width={31.12}
                          height={30.14}
                          alt="icons"
                        />
                      </div>
                      <div className=" flex flex-col justify-start items-start ">
                        <h6 className="text-indigo md:text-sm text-xs">
                          Ngày bắt đầu
                        </h6>
                        <h2 className="text-indigo text-start md:leading-6 md:text-[22px] mt-1 text-xs">
                          {convertDateTimeString(startDate)}
                        </h2>
                      </div>
                    </div>
                  </div>
                </div>
  
                <div className="flex md:flex-row justify-start md:items-start items-center md:gap-5 gap-4">
                  <PhenikaaButton
                    title="Đăng ký ngay"
                    type="secondary"
                    icon={IconArrowRight}
                    onClick={goToRegister}
                  />
                  <PhenikaaButton
                    title="Xem tất cả"
                    type="outline"
                    onClick={goToProgram}
                  />
                </div>
              </div>
            </div>
         </Container>
        </div>
      </div>
    </div>
  );
};

export default Banner;
