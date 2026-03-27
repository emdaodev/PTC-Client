import React from "react";
import Banner from "@/components/Banner";
import PhenikaaButton from "@/components/Button/button";
import Container from "@/components/Container";
import Image from "next/image";
import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";

const Page = () => {
  return (
    <>
      <Banner
        image="/images/banner_contact.jpg"
        title="Đăng ký tư vấn &"
        description="Thông tin liên hệ"
      />
      <div className="flex flex-col md:flex-row w-full h-full md:py-[100px] py-[50px]">
        <Container className="items-center">
          <div className="w-full flex flex-col justify-center ">
            <img
              src="/images/logo/logo1.png"
              className="w-[300px]"
              alt="Phenikaa Training Center"
            />
            <h3 className="font-semibold py-8">
              Trung tâm đào tạo tổng hợp Phenikaa
            </h3>
            <div className="">
              <div className="flex justify-start items-center gap-2">
                <Image
                  src="/images/icons/contact/location-black.svg"
                  className="w-[20px] h-[20px]"
                  width={20}
                  height={20}
                  alt="location"
                />
                <h6>
                  Toà A10 Trường Đại học Phenikaa, Yên Nghĩa, Hà Đông, Hà Nội.
                </h6>
              </div>
              <div className="flex justify-start items-center gap-2 mt-5">
                <Image
                  src="/images/icons/contact/phone-black.svg"
                  className="w-[20px] h-[20px]"
                  width={20}
                  height={20}
                  alt="location"
                />
                <h6>(+84) 123 456 789</h6>
              </div>
              <div className="flex justify-start items-center gap-2 mt-5">
                <Image
                  src="/images/icons/contact/mail-black.svg"
                  className="w-[20px] h-[20px]"
                  width={20}
                  height={20}
                  alt="location"
                />
                <h6>Phenikaa@gmail.com</h6>
              </div>
            </div>
            <div className="flex md:justify-start justify-start items-center gap-3 md:m-0 py-8">
              <div className="bg-primary w-[40px] h-[40px] flex items-center justify-center rounded-full">
                <Link href="https://www.facebook.com/" target="_blank">
                  <Image
                    src="/images/icons/contact/facebook.svg"
                    className="w-[20px] h-[20px]"
                    width={20}
                    height={20}
                    alt="location"
                  />
                </Link>
              </div>
              <div className="bg-primary w-[40px] h-[40px] flex items-center justify-center rounded-full">
                <Link href="/">
                  <Image
                    src="/images/icons/contact/youtube.svg"
                    className="w-[20px] h-[20px]"
                    width={20}
                    height={20}
                    alt="location"
                  />
                </Link>
              </div>
              <div className="bg-primary w-[40px] h-[40px] flex items-center justify-center rounded-full">
                <Link href="/">
                  <Image
                    src="/images/icons/contact/linkedin.svg"
                    className="w-[18px] h-[18px]"
                    width={18}
                    height={18}
                    alt="location"
                  />
                </Link>
              </div>
            </div>

            <Link href="/">
              <PhenikaaButton
                title="Gửi yêu cầu hỗ trợ tới chúng tôi"
                type="primary"
                icon={IconArrowRight}
              />
            </Link>
          </div>
          <div className="w-full mt-10 md:mt-0">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d931.435637045232!2d105.74870248971456!3d20.962851630193025!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x313452efff394ce3%3A0x391a39d4325be464!2zVHLGsOG7nW5nIMSQ4bqhaSBI4buNYyBQaGVuaWthYQ!5e0!3m2!1svi!2s!4v1722418230732!5m2!1svi!2s"
              width="100%"
              height="500px"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </Container>
      </div>
    </>
  );
};

export default Page;
