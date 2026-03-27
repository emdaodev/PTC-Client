import Link from "next/link";
import { IconChevronDown } from "@tabler/icons-react";
import Container from "../Container";
import { getCenters } from "@/apis/center";
import { useEffect, useState } from "react";

const TopBar = () => {
  const [center, setCenter] = useState([]);

  useEffect(() => {
    const FetchCenter = async () => {
      try {
        const res = await getCenters();
        setCenter(res?.results);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    FetchCenter();
  }, []);

  return (
    <Container>
      <div className="md:flex justify-between py-3 w-full hidden">
        <div className="md:flex justify-center items-center gap-10 relative group">
          <div className="flex justify-between items-center gap-2 px-2 cursor-pointer transition duration-300 ease-in-out">
            <h6 className="text-white">Các Trung tâm đào tạo của chúng tôi</h6>
            <IconChevronDown className="text-white" />
          </div>
          <div className="absolute left-0 top-full w-[300px] invisible group-hover:visible z-20">
            <div className="bg-white border border-gray-200 shadow-lg mt-2">
              {center.map((item, index) => (
                <Link
                  href={item.link}
                  key={index}
                  target="_blank"
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-blue-500"
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href="https://semiconductor.phenikaa-uni.edu.vn"
                target="_blank"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-blue-500"
              >
                Trung tâm Đào tạo Thiết kế Vi mạch bán dẫn
              </Link>
            </div>
          </div>
        </div>

        <div className="md:flex flex-row gap-8 justify-center items-center z-10">
          <Link
            href="https://google.com"
            target="_blank"
            className="text-white hover:text-gray-300"
          >
            <h6>Cổng Sinh viên</h6>
          </Link>
          <Link
            href=""
            target="_blank"
            className="text-white hover:text-gray-300"
          >
            <h6>Cổng Giảng viên</h6>
          </Link>
          <Link href="/contact" className="text-white hover:text-gray-300">
            <h6>Liên hệ</h6>
          </Link>
        </div>
      </div>
    </Container>
  );
};

export default TopBar;
