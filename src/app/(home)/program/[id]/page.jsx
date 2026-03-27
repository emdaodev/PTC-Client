"use client";
import { useParams } from "next/navigation";
import Banner from "@/components/ListProgram/SingleProgram/Banner/index";
import Introduction from "@/components/ListProgram/SingleProgram/Introduction";
import CourseDetail from "@/components/ListProgram/SingleProgram/CourseDetail";
import Tutors from "@/components/ListProgram/SingleProgram/Tutors";
import Modal from "@/components/ListProgram/SingleProgram/Modal";
import Panel from "@/components/ListProgram/SingleProgram/Panel";
import { Fragment, useCallback, useEffect, useState } from "react";
import Slider from "@/components/ListProgram/SingleProgram/Slider";
import { getCourseById } from "@/apis/course";
import { ThreeDots } from "react-loader-spinner";
import { useAuth } from "@/hooks/useAuth";

const ProgramDetail = () => {
  const [programs, setPrograms] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isShown, setIsShown] = useState(false);
  const { id } = useParams();
  const { user } = useAuth();

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getCourseById(id);
      setPrograms(res);
    } catch (err) {
      console.log("API error:", err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (id) {
      fetchData();
    }
  }, [fetchData, id]);

  if (!programs) {
    return (
      <div className="w-full flex justify-center items-center h-screen">
        <ThreeDots
          visible={true}
          height="80"
          width="80"
          color="#131D32"
          radius="9"
          ariaLabel="three-dots-loading"
          wrapperStyle={{}}
          wrapperClass=""
        />
      </div>
    );
  }

  return (
    <Fragment>
      <div className="w-full flex flex-col justify-center items-center overflow-hidden">
        <Banner
          programId={programs?.id}
          user={user}
          title={programs?.name}
          description={programs?.description}
          bgImage={programs?.avatar?.path}
          categoryName={programs?.category?.name}
          level={programs?.level}
          price={programs?.price}
          timeStudy={programs?.duration}
          registerDate={programs?.time_apply}
          startDate={programs?.time_start}
          categoryId={programs?.category?.id}
        />
        <Introduction
          dataLesson={programs?.lessons}
          studyTime={programs?.duration}
        />
        <CourseDetail />
        <Tutors setShow={setIsShown} />
        <Panel />
        <Slider />
      </div>
      <Modal isVisible={isShown} onClose={setIsShown} />
    </Fragment>
  );
};

export default ProgramDetail;
