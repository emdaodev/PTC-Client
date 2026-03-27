import Tab from "@/components/Tab/tab";
import { useRouter } from "next/navigation";

const TabSection = ({ activeTab, setActiveTab, className }) => {
  const router = useRouter();

  const handleTabClick = (tab) => {
    router.push(`profile?tab=${tab}`, { shallow: true });
    setActiveTab(tab);
  };

  return (
    <div className={`${className} items-start md:w-1/3 w-full`}>
      <Tab
        url={"info"}
        image={"/images/icons/profile/info.svg"}
        alt={"info"}
        detail={"Thông tin cá nhân"}
        isActive={activeTab === "info"}
        onClick={() => handleTabClick("info")}
      />
      <Tab
        url={"profile"}
        image={"/images/icons/profile/profile.svg"}
        alt={"my-profile"}
        detail={"Hồ sơ cá nhân"}
        isActive={activeTab === "profile"}
        onClick={() => handleTabClick("profile")}
      />
      <Tab
        url={"course"}
        image={"/images/icons/profile/course.svg"}
        alt={"my-course"}
        detail={"Khóa học của tôi"}
        isActive={activeTab === "course"}
        onClick={() => handleTabClick("course")}
      />
      <Tab
        url={"certificate"}
        image={"/images/icons/profile/certificate.svg"}
        alt={"certificate"}
        detail={"Thi chứng chỉ"}
        isActive={activeTab === "certificate"}
        onClick={() => handleTabClick("certificate")}
      />
    </div>
  );
};

export default TabSection;
