import React from "react";
import { IconTrophy, IconStar, IconBuilding } from "@tabler/icons-react";
import { PhenikaaUniSection } from "@/constants/data/data";
import Container from "@/components/Container";

const iconMapping = {
  top1: IconTrophy,
  five_star: IconStar,
  building: IconBuilding,
};

export const Panel = () => {
  return (
    <div className="flex w-full min-h-[371px] bg-primary text-white justify-center items-center">
      <div className="flex container justify-center items-center">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 justify-center items-center gap-[100px] md:py-[100px] py-[50px]">
            {PhenikaaUniSection.educationalPhilosophy.map((item, index) => {
              const IconComponent = iconMapping[item.icon] || IconTrophy;
              return (
                <div
                  className="flex flex-col justify-start items-start md:gap-6 gap-4"
                  key={index}
                >
                  <IconComponent size={46} stroke={2} />
                  <div className="text-left">
                    <h4 className="mb-4">{item.title}</h4>
                    <p className="text-justify">{item.content}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </div>
    </div>
  );
};
