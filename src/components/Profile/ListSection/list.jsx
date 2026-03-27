import { queryRegistrations } from "@/apis/registration";
import Section from "@/components/Profile/Section/section";
import SingleSelect from "@/components/Select/select";
import TabSection from "@/components/TabSection/tabs";
import { useState } from "react";

const ListSection = ({ listCourse, activeTab, setActiveTab, className }) => {
  return (
    <div className="flex flex-col md:w-[1303px] w-full items-center">
      {/* <div className="w-full mb-10">
        <div className="flex justify-start items-start md:w-[860px] gap-5">
          <SingleSelect placeholder={"Danh mục"} />
          <SingleSelect placeholder={"Cấp độ"} />
          <SingleSelect placeholder={"Thời gian đào tạo"} />
          <SingleSelect placeholder={"Trạng thái"} />
        </div>
      </div> */}
      <TabSection
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        className={className}
      />
      <div className="flex flex-col items-start w-full">
        {listCourse ? (
          listCourse.results?.map((item, index) => (
            <Section
              key={index}
              category={item.course?.category.name}
              level={item.course.level}
              image={item.course?.avatar.path}
              title={item.course?.name}
              time={item.course?.duration}
              price={item.course?.price}
              status={item.status}
              timePurchase={item.course?.time_start}
            />
          ))
        ) : (
          <div>Loading...</div>
        )}
      </div>
    </div>
  );
};

export default ListSection;
