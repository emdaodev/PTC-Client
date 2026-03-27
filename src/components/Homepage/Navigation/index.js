import Image from "next/image";
import Link from "next/link";
import { navigations } from "@/constants/data/navigation";
import { usePathname } from "next/navigation";
import { useState } from "react";

export const Navigation = () => {
  const [activeLink, setActiveLink] = useState(usePathname());
  const ItemLink = ({ item }) => {
    const param = usePathname();
    const isActiveLink = item.path === activeLink ? true : false;
    return (
      <div
        className={`flex py-10 border-b-4 hover:border-primary justify-center items-center cursor-pointer ${isActiveLink ? "border-primary" : "border-transparent"
          }`}
      >
        <Link
          className="option"
          href={item.path}
          onClick={() => setActiveLink(item.path)}
        >
          {item.title}
        </Link>
      </div>
    );
  };

  return (
    <div className="md:flex flex-col container hidden justify-center">
      <div className="flex justify-between items-center">
        {/* Logo image */}
        <div className="flex justify-start items-center gap-4">
          <Link href="/">
            <Image
              src="/images/logo/phenikaa-uni-default.png"
              className="w-[261px] h-[48.655px]"
              width={261}
              height={48.655}
              alt="logo Phenikaa Training Center"
            />
          </Link>
        </div>

        <div className="flex justify-center items-center gap-12">
          {navigations.map((item, idx) => (
            <ItemLink item={item} key={idx} />
          ))}
          <div className="flex justify-center items-center relative">
            <input
              placeholder="Search ..."
              className="w-[180px] h-[52px] px-5 py-4 bg-white rounded border
                border-black/30"
            ></input>
            <Image
              className="absolute right-4 w-[20px] h-[20px]"
              src="/images/icons/search.svg"
              width={20}
              height={20}
              alt="Phenikaa Training Center"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
