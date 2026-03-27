"use client";
import { useEffect, useState } from "react";
// import Tab from "@/components/Tab/tab";
import TabSection from "@/components/TabSection/tabs";
import UserProfile from "@/components/Profile/UserProfile/profile";
import UserInfo from "@/components/Profile/UserInfo/info";
import ListSection from "@/components/Profile/ListSection/list";
import ListCertificate from "@/components/Profile/ListCertificate/certificate";
import { queryRegistrations } from "@/apis/registration";
import useGetParams from "@/hooks/useGetParams";
import { getMyAccount } from "@/apis/account";
import Banner from "@/components/Banner";
import Container from "@/components/Container";

export default function Page() {
  const tabParam = useGetParams("tab");
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState(tabParam || "info");
  const [loading, setLoading] = useState(false);
  const [listCourse, setListCourse] = useState(null);

  useEffect(() => {
    if (tabParam) {
      setActiveTab(tabParam);
    }
  }, [tabParam]);

  useEffect(() => {
    const getProfile = async () => {
      try {
        const res = await getMyAccount();
        setUser(res);
      } catch (error) {
        console.log(error);
      }
    };

    getProfile();
  }, []);

  const fetchResultCourse = async () => {
    setLoading(true);
    try {
      const res = await queryRegistrations();
      setListCourse(res);
    } catch (err) {
      console.log("API error:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchResultCourse();
  }, []);

  return (
    <div className="flex flex-col w-full">
      <Banner
        image="/images/banner-profile.png"
        className="h-[190px] md:h-[344px]"
        title={`Xin chào ${user?.name || ""}`}
        description={"Tài khoản của tôi"}
      />
      <div className="flex md:my-[100px] my-[40px] md:flex-row flex-col gap-20">
        <Container>
          {/* First section */}
          <TabSection
            className={"md:flex flex-col hidden"}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />
          {/* Second section */}
          {activeTab === "info" && (
            <UserInfo
              user={user}
              setUser={setUser}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              className={"flex flex-col md:hidden"}
            />
          )}
          {activeTab === "profile" && user && (
            <UserProfile
              user={user}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              className={"flex flex-col md:hidden"}
            />
          )}
          {activeTab === "course" && (
            <ListSection
              listCourse={listCourse}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              className={"flex flex-col md:hidden md:mb-0 mb-8"}
            />
          )}
          {activeTab === "certificate" && (
            <ListCertificate
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              className={"flex flex-col md:hidden md:mb-0 mb-8"}
            />
          )}
        </Container>
      </div>
    </div>
  );
}
