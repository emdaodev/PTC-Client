import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
const Tab = ({ url, image, alt, detail, isActive, onClick }) => {
  const router = useRouter();

  const handleClick = () => {
    router.push(url, undefined, { shallow: true });
    onClick();
  };

  return (
    <button
      className={`flex md:w-[266px] w-full justify-start items-center p-5 ml-1 gap-3
       hover:bg-slate-900 hover:bg-opacity-5 ${
         isActive && "bg-slate-900 bg-opacity-5"
       } rounded-lg`}
      onClick={handleClick}
    >
      <Image
        src={image}
        width={19}
        height={19}
        className="size-[19px] md:size-auto"
        alt={alt}
      />

      <h6 className="font-semibold text-sm text-wrap">{detail}</h6>
    </button>
  );
};

export default Tab;
