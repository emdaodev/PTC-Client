import Image from "next/image";
import Link from "next/link";
const Icons = ({ image, alt, title, content }) => {
  return (
    <div className="flex justify-start items-center gap-3">
      <Image
        src={image}
        width={38}
        height={38}
        className="w-[38px] h-[38px]"
        alt={alt}
      />
      <div className="flex flex-col justify-start items-start">
        <h6 className="text-sm">{title}</h6>
        <h2 className="font-normal text-[22px]">{content}</h2>
      </div>
    </div>
  );
};

export default Icons;
