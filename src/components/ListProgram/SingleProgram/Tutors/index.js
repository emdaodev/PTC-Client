import Container from "@/components/Container";
import Icons from "@/components/ListProgram/SingleProgram/Icons/icon";
const Tutors = ({ setShow }) => {
  return (
    <Container>
      <div className="flex flex-col md:flex-row pt-[100px] justify-between items-center w-full md:gap-x-20">
        <div
          className="flex w-full md:w-[50%] md:h-[704px] h-[346px] justify-center items-center bg-contain bg-no-repeat"
          style={{
            backgroundImage: "url(/images/program-detail/leadership.png)",
          }}
          onClick={() => setShow((prev) => !prev)}
        />

        {/* Part 2 */}
        <div className="flex flex-col w-full md:w-[50%] justify-start items-start gap-10 ">
          <div className="md:flex flex-col justify-start items-start gap-1">
            <h2 className="font-normal md:text-[22px] text-[18px] mt-10 md:mt-0">
              Trung tâm Đào tạo theo Nhu cầu xã hội
            </h2>
            <h4 className="text-orange md:text-[46px] text-[32px]">
              Gặp gỡ người đứng đầu khoa học
            </h4>
          </div>
          <div className="flex flex-col justify-start items-start gap-10">
            <div className="flex flex-col justify-start items-start gap-6">
              <h3 className="font-normal md:text-[32px] text-[28px]">
                GS. TS. Nhà giáo nhân dân Lưu Ngọc Hoạt
              </h3>
              <h6 className="">
                Giáo sư Lưu Ngọc Hoạt đang đảm nhiệm nhiều chức vụ khác tại
                Trường Đại học Phenikaa như là Phó Hiệu trưởng, Trưởng Khoa Khoa
                học Y sinh, và Giám đốc các Trung tâm Đào tạo theo nhu cầu xã
                hội, Trung tâm Ngoại ngữ - Tin học và Kỹ năng; Giám đốc tiểu Dự
                án thành lập Trường Đại học Khoa học sức khoẻ, Đại học Phenikaa.
              </h6>
            </div>
            <div className="grid grid-cols-2 gap-5 md:grid-cols-3 md:gap-10">
              <Icons
                image={"/images/icons/details_course/bus.svg"}
                alt={"bus"}
                title={"Chuyên ngành đào tạo"}
                content={"Y Khoa"}
              />
              <Icons
                image={"/images/icons/details_course/school.svg"}
                alt={"school"}
                title={"Chứng chỉ"}
                content={"Y học"}
              />
              <Icons
                image={"/images/icons/details_course/upper.svg"}
                alt={"arrow"}
                title={"Kinh nghiệm giảng dạy"}
                content={"45 năm"}
              />
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default Tutors;
