"use client";
import { useState, useEffect, useCallback } from "react";
import { Banner } from "@/components/Homepage/Banner";
import { Backgrounds } from "@/components/Homepage/Backgrounds";
import { FilterBackground } from "@/components/Homepage/FilterBackground";
import { ProgramSections } from "@/components/Homepage/ProgramSections";
import { ContactUs } from "@/components/Homepage/ContactUs";
import { Panel } from "@/components/Homepage/Backgrounds/panel";
import { queryCourses } from "@/apis/course";
import { ScrollToTopButton } from "@/components/ScrollButton/button";
import TrainingCenters from "@/components/Homepage/TrainingCenters/page";

export default function Home() {
  const [courses, setCourse] = useState(null);

  const fetchCourses = useCallback(async () => {
    try {
      const params = { page: 1, limit: 7 };
      const res = await queryCourses(params);
      setCourse(res.results);
    } catch (err) {
      console.log("API error:", err);
    }
  }, []);

  useEffect(() => {
    fetchCourses();
  }, []);

  return (
    <main className="w-full overflow-hidden">
      <div className="w-full flex flex-col justify-center items-center">
        <Banner />
        <TrainingCenters />
        <Backgrounds />
        <Panel />
        <FilterBackground />
        <ProgramSections courses={courses} />
        <ContactUs />
      </div>
      <ScrollToTopButton />
    </main>
  );
}
