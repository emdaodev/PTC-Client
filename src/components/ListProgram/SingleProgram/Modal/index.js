import Link from "next/link";
import Image from "next/image";
const Modal = ({ isVisible, onClose }) => {
  if (!isVisible) {
    return null;
  }
  return (
    <div
      className="fixed flex justify-center items-center h-full inset-0 bg-lightBlue bg-opacity-60 backdrop-blur-sm z-30"
      onClick={() => onClose()}
    >
      <div
        className="flex md:flex-row flex-col relative md:w-[1105px] md:min-h-[429px] w-[353px] min-h-[831px] overflow-auto
       md:p-[60px] p-8 bg-white rounded justify-start items-center gap-8"
      >
        <button onClick={() => onClose()} className="absolute top-4 right-4">
          <Image
            src="/images/icons/details_course/close.svg"
            width={18}
            height={18}
            className="w-[18px] h-[18px]"
            alt="close"
          />
        </button>
        <Image
          src="/images/avatars/avatarEcp.png"
          className="md:w-[309px] md:h-[309px] w-[292px] h-[292px] rounded-full flex justify-center items-center"
          width={292}
          height={292}
          alt="modal"
          quality={100}
        />
        <div className="flex flex-col justify-start items-start gap-8 md:w-[644px] md:h-full w-[292px] h-[443px]">
          <div className="flex flex-col justify-start items-start gap-2">
            <h3 className="font-normal text-[28px] md:text-[32px]">
              Nguyen Van Anh
            </h3>
            <h6 className="">Lecturer at phenikaa university</h6>
          </div>
          <div className="flex flex-col justify-start items-start gap-6">
            <h2 className="text-xl md:text-[22px]">Working Process</h2>
            <h6 className="md:w-[644px] w-[292px] text-justify ">
              Dr. Le Thai Ha, born in 1984, received his PhD and Master's
              degrees in IC Design from KU Leuven, Belgium and KAIST, Korea,
              respectively. From 2019 to 2023, he led Viettel's 5G DFE SoC
              project and successfully designed and tested the Chip in 5G RRU.
              From March 2024, he serves as Director of Phenikaa Semiconductor
              Training Center. He has more than 16 years of experience in the
              Semiconductor field with more than 10 successful chips. He is
              interested in both semiconductor training and IC design. His
              expertise includes analog, digital, algorithmic, and systems
              design.
            </h6>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Modal;
