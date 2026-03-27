import { getCertificates } from "@/apis/certificate";
import TabSection from "@/components/TabSection/tabs";
import { stateColor, stateText, textColor } from "@/constants/level";
import useFetch from "@/hooks/useFetch";
import Image from "next/image";

const ListCertificate = ({ activeTab, setActiveTab, className }) => {
  const [data] = useFetch(getCertificates());

  return (
    <div className="flex flex-col w-full items-center gap-5">
      <TabSection
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        className={className}
      />
      {data &&
        data.results.map((item, idx) => (
          <div
            key={idx}
            className="flex md:p-10 flex-col w-full md:flex-row items-start md:items-center gap-6 hover:bg-indigo cursor-pointer"
          >
            {/* Call apis */}
            <Image
              src={"/images/section/sec1.jpg"}
              className="w-full size-auto md:w-[224px] md:h-[150px] md:object-cover"
              width={224}
              height={150}
              alt="certificate"
            />
            <div className="flex flex-row md:flex-col md:items-start items-center gap-3">
              <h4 className="font-bold">Thi chứng chỉ {item.type}</h4>
              {/* Check if purchased or not */}
              <div className="flex items-center">
                <div
                  className={`flex px-3 py-2 rounded items-center gap-3 ${
                    stateColor[item.status]
                  }`}
                >
                  <h6
                    className={`tex-sm font-normal ${textColor[item.status]}`}
                  >
                    {stateText[item.status]}
                  </h6>
                </div>
              </div>
            </div>
          </div>
        ))}
    </div>
  );
};

export default ListCertificate;
