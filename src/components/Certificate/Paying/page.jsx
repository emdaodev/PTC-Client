"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import { getCertificateById } from "@/apis/certificate";
import Link from "next/link";
import PhenikaaButton from "@/components/Button/button";
import { IconArrowRight } from "@tabler/icons-react";

export default function Paying() {
  const certificateId = useSearchParams().get("c");
  const [userInfor, setUserInfor] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      if (certificateId) {
        console.log("getting certi by id:  ", certificateId);
        const res = await getCertificateById(certificateId);
        setUserInfor(res);
      }
    } catch (error) {
      console.log(error);
    }
  }, [certificateId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <div className="flex flex-col gap-12 w-full">
      <div className="flex flex-col md:flex-row justify-between gap-[50px] md:gap-0">
        <div className="flex flex-col w-full md:pr-10">
          <div className="border-b mb-2 flex pb-2">
            <p className="w-[200px] font-bold">Họ tên:</p>
            <span>{userInfor?.user.name}</span>
          </div>
          <div className="border-b mb-2 flex pb-2">
            <p className="w-[200px] font-bold">Email:</p>
            <span>{userInfor?.user.email}</span>
          </div>
          <div className="border-b mb-2 flex pb-2">
            <p className="w-[200px] font-bold">Số điện thoại:</p>
            <span>{userInfor?.user.phone}</span>
          </div>
          <div className="border-b mb-2 flex pb-2">
            <p className="w-[200px] font-bold">Số CCCD/CMND:</p>
            <span>{userInfor?.user.citizenId}</span>
          </div>
          <div className="border-b mb-2 flex pb-2">
            <p className="w-[200px] font-bold">Chứng chỉ đăng ký:</p>
            <span>{userInfor?.type}</span>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center">
          <Image
            src="/images/icons/certificate/qr-code.svg"
            className="w-[234px] h-[236px] object-cover"
            width={234}
            height={236}
            alt="qr-code"
          />
          <div>Quét QR để thanh toán</div>
        </div>
      </div>
      <h6 className="text-center font-normal text-red-600">
        Sau khi thanh toán, nhấn
        <span className="font-bold text-base"> “Kiểm tra đơn hàng”</span> để xem
        trạng thái đơn đăng ký và xác nhận đăng ký thành công! để xem trạng thái
        đơn đăng ký và xác nhận đăng ký thành công!
      </h6>
      <div className="flex flex-col justify-center md:flex-row items-center gap-5">
        <Link href="/profile?tab=certificate">
          <PhenikaaButton title="Kiểm tra đơn hàng" icon={IconArrowRight} />
        </Link>
        <Link href="/program">
          <PhenikaaButton title="Đăng ký chứng chỉ mới" type="outline1" />
        </Link>
      </div>
    </div>
  );
}
