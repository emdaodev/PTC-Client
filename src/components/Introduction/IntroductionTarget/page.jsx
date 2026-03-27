import Container from "@/components/Container";
import { introductionTarget } from "@/constants/data/data";
import Image from "next/image";

const IntroductionTarget = () => {
  return (
    <div className="flex flex-col w-full h-full items-center bg-primary md:py-[100px] py-[50px]">
      <Container>
        <div className="flex flex-col w-full h-full">
          <div className="flex flex-col items-center text-center w-full mb-[60px]">
            <div className="mb-6">
              <h4 className="text-white mb-1 font-normal">
                {introductionTarget.title}
              </h4>
              <h2 className="text-orange">{introductionTarget.description}</h2>
            </div>
            <h6 className="text-center text-white md:w-[880px]">
              {introductionTarget.content}
            </h6>
          </div>
          <Image
            className="w-[1440px] h-[600px]"
            src={introductionTarget.imageLink}
            width={1440}
            height={600}
            style={{ width: "auto", height: "auto" }}
            alt="introduction target"
          />
        </div>
      </Container>
    </div>
  );
};

export default IntroductionTarget;
