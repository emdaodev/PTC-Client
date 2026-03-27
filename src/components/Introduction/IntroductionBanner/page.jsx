"use client";
import PhenikaaButton from "@/components/Button/button";
import Container from "@/components/Container";
import { introductionBanner } from "@/constants/data/data";
import Image from "next/image";
import { IconArrowRight } from "@tabler/icons-react";
import Link from "next/link";

const IntroductionBanner = () => {
  return (
    <Container>
      <div className="flex md:flex-row flex-col-reverse justify-between md:gap-x-[120px] w-full items-center md:py-[100px] py-[50px]">
        <div className="flex flex-col">
          <h4 className="font-bold">{introductionBanner.title}</h4>
          <h1>{introductionBanner.description}</h1>
          <h4 className="font-normal md:my-[60px] my-5 text-base">
            {introductionBanner.content}
          </h4>
          <Link href={"/contact"}>
            <PhenikaaButton
              title="Các Trung tâm đào tạo của chúng tôi"
              type="primary"
              icon={IconArrowRight}
            />
          </Link>
        </div>
        <Image
          priority={true}
          src={introductionBanner.imageLink}
          width={740}
          height={700}
          className="w-full h-auto md:w-[740px] md:h-[700px] md:mb-0 mb-[60px]"
          alt="introduction banner"
        />
      </div>
    </Container>
  );
};

export default IntroductionBanner;
