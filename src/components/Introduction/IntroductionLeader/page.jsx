import PhenikaaButton from "@/components/Button/button";
import Container from "@/components/Container";
import { introductionLeader } from "@/constants/data/data";
import Image from "next/image";
import { IconArrowRight } from "@tabler/icons-react";

const IntroductionLeader = () => {
  return (
    <Container>
      <div className="flex flex-col w-full h-full items-center md:py-[100px] py-[50px]">
        <div className="flex flex-col w-full h-full">
          <div className="flex flex-col items-center text-center w-full md:mb-[60px] mb-5">
            <h4 className="mb-1 font-normal">{introductionLeader.title}</h4>
            <h2 className="">{introductionLeader.description}</h2>
          </div>
          <div className="w-full flex md:flex-row flex-col">
            {introductionLeader.leaders.map((leader, index) => (
              <div
                className="flex flex-wrap justify-end w-full md:h-[613px] h-[400px]"
                style={{
                  backgroundImage: `url(${leader.imageLink})`,
                  backgroundRepeat: "no-repeat",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
                key={index}
              >
                <div className="flex flex-col p-8 bg-gradient-to-b from-customDark via-customMid to-customEnd justify-end items-start gap-3 w-full">
                  <h4 className="font-bold truncate overflow-hidden text-ellipsis whitespace-nowrap text-white">
                    {leader.name}
                  </h4>
                  <p className="line-clamp-3 w-full overflow-hidden text-ellipsis display-box text-white">
                    {leader.description}
                  </p>
                  <PhenikaaButton
                    title="Xem chi tiết"
                    icon={IconArrowRight}
                    type="no_border"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
};

export default IntroductionLeader;
