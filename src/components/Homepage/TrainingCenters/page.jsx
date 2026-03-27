import { trainingCenters } from "@/constants/data/data";
import React from "react";
import Slider from "react-slick";
import sliderSettings from "./sliderSettings";
import Image from "next/image";
import { IconArrowRight } from "@tabler/icons-react";
import PhenikaaButton from "@/components/Button/button";
import Link from "next/link";
import { trainingCentersList } from "@/constants/data/data";
import Container from "@/components/Container";

const TrainingCenters = () => {
  return (
    <Container className="my-[50px] md:my-[100px]">
      <div className="flex flex-col items-center w-full">
        <h5>{trainingCenters.name}</h5>
        <h2 className="md:mb-[60px] text-center">{trainingCenters.title}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 w-full">
          {trainingCentersList.map((item, index) => (
            <div
              className="flex flex-col w-full h-[460px] relative"
              key={index}
            >
              <Image
                className="object-cover w-full h-28 md:size-full"
                src={item.image}
                alt="language_center"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
              <div
                className="absolute bottom-0 left-0 w-full p-[32px] text-white"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(16, 16, 26, 0.00) 0%, rgba(16, 16, 26, 0.50) 41.67%, #10101A 97.67%)",
                }}
              >
                <h4 className="font-semibold">{item.name}</h4>
                <h6 className="truncate">{item.des}</h6>
                <Link href={item.link} target="_blank">
                  <PhenikaaButton
                    title="Tìm hiểu thêm"
                    icon={IconArrowRight}
                    type="no_border"
                  />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
};

export default TrainingCenters;
