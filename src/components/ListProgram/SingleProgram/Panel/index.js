import Container from "@/components/Container";

const Panel = () => {
  return (
    <Container>
      <div className="flex flex-col pt-10 w-full bg-white justify-center items-center md:pt-[100px]">
        <div className="flex md:flex-row flex-col justify-between items-center md:gap-[100px] gap-10">
          <div className="flex flex-col w-full md:w-[60%] justify-center items-start">
            <h3 className="font-normal mb-6">
              Tư cách cựu sinh viên Phenikaa và chứng chỉ chuyên nghiệp
            </h3>
            <h6 className="font-semibold mb-6">
              Sau khi hoàn thành SEP, bạn sẽ nhận được Chứng chỉ Chuyên nghiệp
              và trạng thái Cựu sinh viên GSB, bao gồm các lợi ích sau:
            </h6>
            <ul className="ml-4 list-disc">
              <li>
                Mạng lưới cựu sinh viên - Truy cập danh mục cựu sinh viên GSB,
                các nhóm trực tuyến và lịch sự kiện dành cho cựu sinh viên các
                chương trình MBA, Tiến sĩ, Thạc sĩ (MSx) và SEP.
              </li>
              <li className="my-5">Invitation to annual Alumni Weekend</li>
              <li>
                15% discount on open-enrollment Executive Education programs
                (excluding SEP) and Stanford Continuing Studies courses
              </li>
              <li className="mt-5">
                Alumni access to the Stanford Golf Course
              </li>
            </ul>
          </div>
          <div className="flex justify-center items-center">
            <img
              src="/images/program-detail/promo.png"
              className="size-auto md:w-[678px] md:h-[392px] object-contain bg-center"
            />
          </div>
        </div>
      </div>
    </Container>
  );
};

export default Panel;
