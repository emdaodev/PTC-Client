import style from "@/components/ListProgram/SingleProgram/Panel/style.css";

const RegisterPanel = () => {
  return (
    <div className="flex flex-col min-h-[586.09px] w-full bg-white">
      <div className="flex md:flex-row-reverse flex-col justify-between items-center w-full md:px-[120px] px-5 gap-10 mb-[60px] md:mb-0">
        <div className="flex flex-col md:w-[902px] w-full justify-center items-start">
          <h3 className="font-normal mb-6">Introduction programs</h3>
          <h6 className="font-semibold mb-6">
            Upon completion of SEP, you will earn a Professional Certificate and
            GSB Alumni status, which includes the following benefits:
          </h6>
          <ul className="list-outside ">
            <li>
              Alumni Network – Access the GSB alumni directory, online groups,
              and events calendar for alumni of the MBA, PhD, Master’s (MSx),
              and SEP programs
            </li>
            <li>Invitation to annual Alumni Weekend</li>
            <li>
              15% discount on open-enrollment Executive Education programs
              (excluding SEP) and Stanford Continuing Studies courses
            </li>
            <li>Alumni access to the Stanford Golf Course</li>
          </ul>
        </div>

        <div className="relative md:w-[678px] md:h-[392px] w-[353px] h-[204.09px] flex-shrink-0 items-center">
          <div
            className="third-pic md:w-56 md:h-72 w-[116.63px] h-[149.95px] left-0 top-0 absolute z-10"
            style={{
              backgroundImage: "url(/images/section/part4.jpg)",
              backgroundRepeat: "no-repeat",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div
            className="second-pic md:w-[312px] md:h-72 w-[162.44px] h-[149.95px] md:left-[678px] md:top-[45px]
            left-[353px] top-[23.43px] origin-top-left rotate-180 absolute z-10"
            style={{
              backgroundImage: "url(/images/section/part5.jpg)",
              backgroundRepeat: "no-repeat",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div
            className="main-pic md:w-[373px] md:h-[319px] w-[194.20px] h-[166.09px] md:left-[502px] md:top-[73px]
            left-[261.37px] top-[38.01px] absolute origin-top-left rotate-180 border-4 border-white z-20"
            style={{
              backgroundImage: "url(/images/section/part6.jpg)",
              backgroundRepeat: "no-repeat",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default RegisterPanel;
