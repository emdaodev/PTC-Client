import Container from "@/components/Container";
import { useState } from "react";

export const FilterBackground = () => {
  const [selected, setSelected] = useState("Tại sao chọn chúng tôi");

  const SectionOption = ({ option }) => {
    return (
      <button
        className={`md:px-10 md:py-6 p-4 ${
          selected === option ? "bg-white" : "bg-neutral-300"
        }`}
        onClick={() => setSelected(option)}
      >
        <h6 className="text-black font-semibold">{option}</h6>
      </button>
    );
  };

  return (
    <div className="flex md:py-[100px] py-[40px] bg-indigo w-full justify-center items-center">
      <div className="flex justify-center w-full">
        <Container>
          <div
            className="flex md:h-[600px] h-[442px] md:w-[872px] w-full md:mb-0 mb-5"
            style={{
              backgroundImage: "url(/images/home/why-choose-us.jpg)",
              backgroundRepeat: "no-repeat",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div className="flex flex-col md:justify-start md:items-start justify-center items-center md:h-[600px] h-full w-full">
            <div className="flex flex-wrap md:flex-row justify-start items-start gap-1 w-full">
              <SectionOption option={"Tại sao chọn chúng tôi"} />
              <SectionOption option={"Tiềm năng phát triển"} />
              <SectionOption option={"Chương trình học đa dạng"} />
              {/* <SectionOption option={"Price list"} /> */}
            </div>
            <div className="flex flex-col h-full w-full md:px-20 px-8 bg-white justify-center items-start gap-6 py-[40px] md:py-0 overflow-y-auto">
              <h3 className="font-normal text-black">{selected}</h3>
              <h6 className=" multilines">
                Hiệp hội cựu sinh viên Đại học Phenikaa vui mừng thông báo về sự
                xuất hiện của KU Alumni Connect. Đây là nền tảng xây dựng cộng
                đồng mới dành cho cựu sinh viên Phenikaa. Đây là nơi trực tuyến
                duy nhất mà bạn có thể tìm thấy và kết nối với tất cả 90.000 cựu
                sinh viên Phenikaa. Tất cả cựu sinh viên đều được ghi danh tự
                động!
                <br />
                Đại học Phenikaa được John Smith thành lập vào năm 1920 vì lợi
                ích công cộng và được công nhận trên toàn cầu. Trong suốt lịch
                sử vĩ đại của chúng tôi, Phenikaa đã mang lại cơ hội tiếp cận
                nhiều cơ hội học tập đa dạng. Là trường dẫn đầu thế giới về giáo
                dục đại học, Trường đã đi tiên phong trong việc thay đổi lĩnh
                vực này.
                <br />
                Hiệp hội cựu sinh viên Đại học Phenikaa vui mừng thông báo về sự
                xuất hiện của KU Alumni Connect. Đây là nền tảng xây dựng cộng
                đồng mới dành cho cựu sinh viên Phenikaa. Đây là nơi trực tuyến
                duy nhất mà bạn có thể tìm thấy và kết nối với tất cả 90.000 cựu
                sinh viên Phenikaa. Tất cả cựu sinh viên đều được ghi danh tự
                động! Đại học Phenikaa được John Smith thành lập vào năm 1920 vì
                lợi ích công cộng và được công nhận trên toàn cầu.
              </h6>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
};
