import Image from "next/image";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import QRCode from "qrcode";
import BoxDetail from "../BoxDetail/detail";
import Link from "next/link";
import useGetParams from "@/hooks/useGetParams";
import { getRById } from "@/apis/registration";
import PhenikaaButton from "../Button/button";

const PurchasePage = ({ user }) => {
  const rParam = useGetParams("r");
  const [regis, setRegis] = useState(null);
  const [url, setUrl] = useState("");
  const [isExpired, setIsExpired] = useState(false);
  const [isSuccess, setSuccess] = useState(false);

  useEffect(() => {
    const handleGenerate = async () => {
      const url = "https://me.momo.vn/WEIGiAsDiJU4uyTDURCz";
      try {
        const qrCodeUrl = await QRCode.toDataURL(url);
        setUrl(qrCodeUrl);
      } catch (error) {
        console.log(error);
      }
    };

    handleGenerate();
  }, []);

  useEffect(() => {
    const getRInfo = async () => {
      try {
        const res = await getRById(rParam);
        setRegis(res);
      } catch (error) {
        toast.error("Có lỗi xẩy ra");
      }
    };

    if (rParam !== null) {
      getRInfo();
    }
  }, [rParam]);

  return (
    <div className="flex flex-col gap-12 w-full">
      <div className="flex flex-col md:flex-row justify-between gap-[50px] md:gap-0">
        <div className="flex flex-col items-center w-full md:pr-10">
          <BoxDetail
            border={"border-b border-gray-300 pb-4"}
            label={"Họ tên:"}
            detail={user?.name}
          />
          <BoxDetail
            border={"border-b border-gray-300 py-4"}
            label={"Email:"}
            detail={user?.email}
          />
          <BoxDetail
            border={"border-b border-gray-300 py-4"}
            label={"Số điện thoại:"}
            detail={user?.phone}
          />
          <BoxDetail
            border={"border-b border-gray-300 py-4"}
            label={"Số CCCD/CMND"}
            detail={"123456789"}
          />
          <BoxDetail
            border={"border-b border-gray-300 py-4"}
            label={"Danh mục chương trình:"}
            detail={regis?.course?.category?.name}
          />
          <BoxDetail
            border={"py-4"}
            label={"Khóa học đăng ký:"}
            detail={regis?.course?.name}
          />
        </div>
        {isSuccess ? (
          <div className="flex flex-col justify-center items-center">
            <div className="flex flex-col items-center">
              <Image
                src="/images/icons/register/success.svg"
                width={87}
                height={87}
                className="w-[87px] h-[87px]"
                style={{ width: "auto", height: "auto" }}
                alt="success-check"
              />
              <h4 className="text-lightGreen font-bold leading-normal mt-6 mb-3">
                Chúc mừng
              </h4>
              <h3 className="font-normal leading-normal text-center">
                Bạn đã đăng ký khóa học thành công!
              </h3>
            </div>
          </div>
        ) : (
          url && (
            <div className="flex flex-col items-center justify-center">
              <Image
                src={`${url}`}
                className="w-[231px] h-[233px] object-cover"
                width={231}
                height={233}
                alt="qrcode"
              />
              <h2 className="font-normal text-center">Quét QR để thanh toán</h2>
            </div>
          )
        )}
      </div>
      <h6 className="text-center font-normal text-red-600">
        Sau khi thanh toán, nhấn
        <span className="font-bold text-base"> “Kiểm tra đơn hàng”</span> để xem
        trạng thái đơn đăng ký và xác nhận đăng ký thành công! để xem trạng thái
        đơn đăng ký và xác nhận đăng ký thành công!
      </h6>
      <div className="flex flex-col justify-center md:flex-row items-center gap-5">
        <PhenikaaButton
          title="Kiểm tra đơn hàng"
          onClick={() => setSuccess(!isSuccess)}
        />
        <Link href="/profile?tab=course">
          <PhenikaaButton title="Xem trong đơn hàng" type="outline1" />
        </Link>
      </div>
    </div>
  );
};

export default PurchasePage;
