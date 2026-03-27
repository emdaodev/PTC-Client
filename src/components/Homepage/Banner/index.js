import { BannerSection, TrainingCenter } from "@/constants/data/data";
import { IconArrowRight } from "@tabler/icons-react";
import PhenikaaButton from "@/components/Button/button";
import Container from "@/components/Container";
import Link from "next/link";

export const Banner = () => {
  return (
    <div
      className="relative md:h-[757px] w-full min-h-[401px] bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url(/images/home/banner.jpg) " }}
    >
      <div className="absolute inset-0 bg-[rgba(16,16,26,0.4)]"></div>
      <div className="relative flex w-full h-full">
        <Container className={"md:items-center"}>
          <div className="flex md:justify-start md:items-start justify-center items-center my-[100px]">
            <div className="flex flex-col justify-start items-start w-full">
              <div className="flex flex-col justify-start items-start">
                <div className="flex flex-col justify-start items-start text-white">
                  <h4>{BannerSection.name}</h4>
                  <h1 className="text-orange pb-[40px]">
                    {BannerSection.title}
                  </h1>
                </div>
                <div className="md:flex px-5 border-l-4 border-white hidden text-white">
                  <h6 className="w-[700px]">{BannerSection.script}</h6>
                </div>
              </div>
              <div className="text-white text-center justify-start items-center flex flex-col md:flex-row py-[48px]">
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 items-center gap-4">
                  {TrainingCenter.map((item, index) => (
                    <Link key={index} href={item.link} target="_blank">
                      <div className="flex flex-col gap-3 hover:bg-customHover items-center w-[150px] sm:w-[200px] md:w-[270px] p-[10px] sm:p-[15px] md:p-[20px]">
                        <img
                          className="w-[60px] sm:w-[70px] md:w-[80px] h-[60px] sm:h-[70px] md:h-[80px] object-cover"
                          src={item.image}
                          alt="user-avatar"
                        />
                        <h6 className="text-sm sm:text-base md:text-lg">
                          {item.title}
                        </h6>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
              <div className="flex md:flex-row flex-col justify-start items-start">
                <Link href={"/contact"}>
                  <PhenikaaButton
                    title="Liên hệ với chúng tôi"
                    type="secondary"
                    icon={IconArrowRight}
                  />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
};
