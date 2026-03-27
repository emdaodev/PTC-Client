import Link from "next/link";
import Image from "next/image";
import { convertDateTimeString } from "@/utils/config/convert-data";
import { stateColor, stateText, textColor } from "@/constants/level";
import { convertMoney } from "@/utils/convert";

const Section = ({
  category,
  level,
  image,
  title,
  time,
  price,
  status,
  success,
  timePurchase,
}) => {
  return (
    <div className="flex flex-col w-full md:p-10 hover:bg-indigo cursor-pointer mt-5">
      <div className="flex justify-start items-center gap-3 mb-6">
        <button className="px-3 py-1 rounded border border-black border-opacity-5">
          <h6 className="font-semibold">{category}</h6>
        </button>
        <button className="px-3 py-1 rounded border border-black border-opacity-5">
          <h6 className="font-semibold">{stateText[status]}</h6>
        </button>
      </div>

      <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
        {/* Call apis */}
        <Image
          src={image}
          className="w-full size-auto md:w-[224px] md:h-[150px] md:object-cover"
          width={224}
          height={150}
          alt="certificate"
        />
        <div className="flex flex-col items-start gap-3">
          <h4 className="font-bold">{title}</h4>
          <div className="flex gap-2">
            <h6 className="">Thời gian đào tạo: </h6>
            <h6 className="font-semibold">{time} tuần</h6>
          </div>
          <div className="flex gap-2">
            <h6 className="">Chi phí đào tạo: </h6>
            <h6 className="font-semibold text-black">
              {convertMoney(price)} VNĐ
            </h6>
          </div>
          {/* Check if purchased or not */}
          <div className="flex items-center">
            <div
              className={`flex px-3 py-2 rounded items-center gap-3 ${stateColor[status]}`}
            >
              <h6 className={`tex-sm font-normal ${textColor[status]}`}>
                {stateText[status]}
              </h6>
            </div>
            <div className="border-l-2 h-[18px] border-black mx-3 my-2" />
            <h6>{convertDateTimeString(timePurchase)}</h6>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section;
