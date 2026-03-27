"use client";
import { PhenikaaUniSection } from "@/constants/data/data";
import PhenikaaButton from "@/components/Button/button";
import { IconArrowRight } from "@tabler/icons-react";
import Link from "next/link";
import Container from "@/components/Container";

export const Backgrounds = () => {
  return (
    <div className="flex w-full">
      <div
        className="relative flex md:h-full w-full"
        style={{
          backgroundImage: "url(/images/home/about-pka.jpg)",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="flex flex-col w-full justify-center items-center bg-black bg-opacity-60 backdrop-blur-sm text-white">
          <Container>
            <div className="flex flex-col md:flex-row justify-between items-center my-[50px] md:my-[100px]">
              <div className="flex w-full flex-col md:h-full">
                <img
                  src="/images/logo/logo2.png"
                  className="w-[219px] h-10 mb-2"
                  alt="Phenikaa Training Center"
                />
                <h4>Đáp ứng mọi mục tiêu & nhu cầu</h4>
                <h2 className="text-orange md:w-[375px]">
                  Thay đổi tương lai của chính bạn
                </h2>
              </div>

              <div className="flex flex-col justify-center items-center md:ml-[185px]">
                <div className="flex flex-col md:justify-start justify-center items-start">
                  <h3 className="mb-6">{PhenikaaUniSection.name}</h3>
                  <p className="mb-8 pr-2">{PhenikaaUniSection.about}</p>
                  <Link href={"https://phenikaa-uni.edu.vn/"} target="_blank">
                    <PhenikaaButton
                      title="Xem thêm"
                      type="outline"
                      icon={IconArrowRight}
                    />
                  </Link>
                </div>
              </div>
            </div>
          </Container>
        </div>
      </div>
    </div>
  );
};
