"use client";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import useGetParams from "@/hooks/useGetParams";
import ResultPage from "@/components/QRCode/page";
import SingleSelect from "@/components/Select/select";
import Progress from "@/components/Progress/progress";
import { createRegistration } from "@/apis/registration";
import { allCategory, allCourseByCategory } from "@/apis/all";
import UserInfo from "@/components/CourseRegister/UserInfo/info";
import { getMyAccount } from "@/apis/account";
import { tabStepMap, stepTabMap } from "@/constants/step";
import PhenikaaButton from "@/components/Button/button";
import { IconArrowRight } from "@tabler/icons-react";
import Banner from "@/components/Banner";
import Container from "@/components/Container";

const RegistrationPage = () => {
  const router = useRouter();
  const categoryParam = useGetParams("category");
  const courseParam = useGetParams("course");
  const tabParam = useGetParams("tab");

  const [comment, setComment] = useState("");
  const [courses, setCourses] = useState([]);
  const [category, setCategory] = useState([]);
  const [errors, setErrors] = useState({});
  const [categoryId, setCategoryId] = useState(categoryParam);
  const [courseId, setCourseId] = useState(courseParam);
  const [user, setUser] = useState(null);
  const [step, setStep] = useState(1);
  const [activeTab, setActiveTab] = useState(tabParam || "info");
  const [registrationDetails, setRegistrationDetails] = useState(null);

  useEffect(() => {
    const extractParameters = () => {
      if (categoryId) {
        callCategory(categoryId);
        callCourse(categoryId.id || categoryParam);
      } else {
        callCategory();
      }
    };

    extractParameters();
  }, [categoryId]);

  const handleNext = async (e) => {
    e.preventDefault();
    if (courseId === null && step === 2) {
      setErrors({ ...errors, course: "Cần chọn khóa học" });
      return;
    }
    if (step === 2) {
      try {
        const data = { course: courseId?.id, comment };
        const res = await createRegistration(data);
        setRegistrationDetails(res);

        toast.success(
          `${res.user?.name} đăng ký thành công khóa học ${res.course?.name}`
        );

        setStep((per) => per + 1);
        const nextTab = stepTabMap[step + 1];
        router.push(`?tab=${nextTab}&r=${res.id}`, { shallow: true });
        setActiveTab(nextTab);
      } catch (error) {
        console.log(error);
      }
    } else {
      // Proceed to the next step
      const nextStep = step + 1;
      const nextTab = stepTabMap[nextStep];
      router.push(`?tab=${nextTab}`, { shallow: true });
      setActiveTab(nextTab);
      setStep((per) => per + 1);
    }
  };

  const handleBack = () => {
    if (step === 1) {
      router.push(`/program`);
      return;
    }
    const prevStep = step - 1;
    const prevTab = stepTabMap[prevStep];
    router.push(`?tab=${prevTab}`, { shallow: true });
    setActiveTab(prevTab);
    setStep(prevStep);
    console.log("step", step);
  };

  useEffect(() => {
    if (tabParam) {
      setStep(tabStepMap[tabParam]);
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

  // Call category
  const callCategory = async (categoryIdParam) => {
    try {
      const res = await allCategory();
      setCategory(res);
      if (res.length > 0 && categoryIdParam) {
        const selectedCategory = res.findIndex(
          (category) => category.id === categoryIdParam
        );
        if (selectedCategory !== -1) {
          setCategoryId(res[selectedCategory]);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Call course from category
  const callCourse = async (categoryId) => {
    try {
      const res = await allCourseByCategory(categoryId);
      setCourses(res);

      if (res.length > 0 && categoryId) {
        const selectedCourse = res.find((course) => course.id === courseId);

        if (selectedCourse) {
          setCourseId(selectedCourse);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleCourseChange = (option) => {
    setCourseId(option);
  };

  const handleCategoryChange = (option) => {
    setCategoryId(option);
    setCourseId(null);
  };

  const handleChangeInput = (e) => {
    setComment(e.target.value);
  };

  const handleError = () => {
    setErrors((prev) => ({ ...prev, course: null }));
  };

  return (
    <div className="flex flex-col items-center">
      <Banner
        image="/images/certificate/banner.jpg"
        className="h-[190px] md:h-[344px]"
        title={"Trao niềm tin gửi gắm tương lai"}
        description={"Đăng ký khóa đào tạo"}
      />
      <Container>
        <div className="flex flex-col container w-full items-center py-[100px]">
          <div className="flex w-full">
            <Progress currentStep={step} />
          </div>
  
          {activeTab === "info" && user && <UserInfo user={user} />}
          {activeTab === "register" && (
            <div className="flex w-full flex-col">
              <div className="flex flex-col md:flex-row w-full gap-5">
                {category && (
                  <div className="w-full">
                    <SingleSelect
                      label="Danh mục khoá đào tạo *"
                      options={category}
                      placeholder="Chọn danh mục khoá đào tạo phù hợp với bạn"
                      error={errors.category}
                      setValue={handleCategoryChange}
                      value={categoryId}
                      close={() => setCourseId(null)}
                      setErrors={handleError}
                    />
                  </div>
                )}
  
                <div className="w-full">
                  <SingleSelect
                    label="Khoá đào tạo *"
                    options={courses}
                    placeholder="Chọn chương trình phù hợp với bạn"
                    error={errors.course}
                    setValue={handleCourseChange}
                    value={courseId}
                    disabled={categoryId === null}
                    setErrors={handleError}
                  />
                </div>
              </div>
  
              <div className="flex flex-col mt-5">
                <p className="mb-3">Lời nhắn</p>
                <textarea
                  name="comment"
                  onChange={handleChangeInput}
                  value={comment}
                  className="rounded-md w-full h-[143px] resize-none border-[1.5px] px-5 py-4 text-light border-solid"
                  placeholder="Leave us a message"
                />
              </div>
            </div>
          )}
          {activeTab === "confirm" && (
            <ResultPage user={user} course={registrationDetails?.course} />
          )}
  
          {step < 3 && (
            <div className="flex w-full justify-between items-center mt-[100px]">
              <PhenikaaButton
                onClick={handleBack}
                type="outline1"
                title="Trở lại"
              />
  
              <PhenikaaButton
                onClick={handleNext}
                title={step === 2 ? "Đăng ký" : "Tiếp theo"}
                icon={IconArrowRight}
              />
            </div>
          )}
        </div>
      </Container>
    </div>
  );
};

export default RegistrationPage;
