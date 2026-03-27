import Container from "@/components/Container";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const choices = ["First name", "Last name", "Email", "Phone number"];
                             
export const ContactUs = ({}) => {
  return (
    <div className="flex flex-col w-full">
      <div
        className="flex h-full"
        style={{
          backgroundImage: "url(/images/home/contact.jpg)",
          minHeight: "1071px",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="flex flex-col w-full justify-center items-center bg-black text-white bg-opacity-60 backdrop-blur-sm py-[100px]">
          <Container>
            <div className="flex flex-col justify-center items-center gap-12 w-full md:px-[120px] px-5">
              <div className="flex flex-col w-full justify-center items-center gap-6">
                <h2 className="text-center text-orange">
                  Liên hệ với chúng tôi
                </h2>
                <div className="justify-start items-center gap-4 flex">
                  <h3 className="text-center text-white font-normal">
                    Gửi yêu cầu hỗ trợ
                  </h3>
                  <img
                    src="/images/icons/hi-five.svg"
                    className="md:w-[26.08px] w-[20.54px] md:h-[34px] h-[26.78px]"
                    alt="send a support request"
                  />
                </div>
                <h6 className="text-center md:w-[541px] w-full">
                  Để gửi yêu cầu hỗ trợ, vui lòng điền vào biểu mẫu dưới đây và
                  chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất. 
                </h6>
              </div>
              <div className="w-full md:w-[800px] flex flex-col justify-center items-center gap-5">
                <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-5">
                  {choices.map((choice, idx) => (
                    <div
                      className="flex flex-col justify-start items-start gap-2"
                      key={idx}
                    >
                      <h6 className="text-sm">{choice} *</h6>
                      <input
                        className="w-full px-5 py-4 rounded border border-white/opacity-60 bg-transparent text-white placeholder-white/opacity-40"
                        placeholder={`Your ${choice.toLowerCase()}`}
                      />
                    </div>
                  ))}
                </div>
                <div className="flex w-full flex-col justify-start items-start gap-2">
                  <h6 className="text-sm">Message *</h6>
                  <textarea
                    className="w-full h-[300px] px-5 py-4 rounded border border-white/opacity-60 bg-transparent text-white placeholder-white/opacity-40"
                    placeholder="Leave us a message"
                  />
                </div>
                <button className="w-full h-[59px] px-8 py-5 bg-indigo rounded flex justify-center items-center gap-2">
                  <h6 className="text-black font-semibold">Send</h6>
                </button>
              </div>
            </div>
          </Container>
        </div>
      </div>
    </div>
  );
};
