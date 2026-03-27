import Link from "next/link";
import Image from "next/image";
import style from "@/components/ListProgram/SingleProgram/Slider/style.css";

const Slider = () => {
  return (
    <div className="flex flex-col bg-indigo w-full my-[100px]">
      <div className="flex flex-col justify-between items-center w-full md:h-[655px] min-h-[631px] overflow-hidden my-10 md:my-0">
        <div className="flex flex-col h-full justify-center items-center gap-10">
          <div className="flex flex-col justify-center items-center leading-normal gap-6">
            <h4 className="md:text-[46px] text-[32px] font-bold">
              Learning in Action
            </h4>
            <h6 className="text-center md:w-[867px] w-[353px] ">
              I have improved my communication skills and I am able to drive
              more energy and engagement towards my stakeholders. The different
              frameworks taught in the course gave me a broader understanding,
              and they have a powerful effect and fast results. The program has
              boosted my self-confidence.
            </h6>
          </div>
          <div className="slide-track flex space-x-5 md:w-[2980px] w-[393px]">
            {[...Array(6)].map((item, idx) => (
              <div
                className="md:min-w-[980px] md:h-[280px] min-w-[353px] min-h-[316px] flex flex-col bg-white justify-center items-center p-5 md:p-0"
                key={idx}
              >
                <div className="flex justify-between items-center md:w-[792px] md:h-[93px] w-[292px] h-[73px] mb-8">
                  <div className="flex justify-center items-start">
                    <Image
                      src="/images/avatars/avatarEcp.png"
                      width={93}
                      height={93}
                      className="rounded-full mr-5 md:w-[93px] md:h-[93px] w-[73px] h-[73px]"
                      alt="avatar"
                    />
                    <div className="flex flex-col justify-center items-start">
                      <h2 className="font-bold text-lg">Name Benefit</h2>
                      <h6 className="">Title</h6>
                      <h6 className="">Content</h6>
                    </div>
                  </div>
                  <Image
                    src="/images/icons/details_course/mark.svg"
                    width={74}
                    height={68.868}
                    className="flex-shrink-0 md:w-[74px] md:h-[68.868px] w-[37.30px] h-[34.62px]"
                    alt="mark"
                  />
                </div>
                <div className="text-center md:w-[867px] w-[292px]">
                  <h6 className="leading-normal ">
                    I have improved my communication skills and I am able to
                    drive more energy and engagement towards my stakeholders.
                    The different frameworks taught in the course gave me a
                    broader understanding, and they have a powerful effect and
                    fast results. The program has boosted my self-confidence.
                  </h6>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Slider;
