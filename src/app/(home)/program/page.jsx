"use client";

import { useCallback, useEffect, useState } from "react";
import { queryCourses } from "@/apis/course";
import { ThreeDots } from "react-loader-spinner";
import { ListProgram } from "@/components/ListProgram/Programs";
import Banner from "@/components/Banner";
import { getCenters } from "@/apis/center";
import useGetParams from "@/hooks/useGetParams";
export default function Page() {
  const [course, setCourse] = useState(null);
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(3);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    level: [],
    duration: [],
    category: [],
    searchTerm: null,
  });
  const selectedCenter = useGetParams("center");
  const [center, setCenter] = useState();

  const getAllCenters = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getCenters();
      setCenter(res?.results?.find((item) => item.id === selectedCenter)?.name);
    } catch (error) {
      console.log("Get Center API error: ", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const totalPages = Math.ceil(course?.totalResults / limit);

  const [isSearch, setIsSearch] = useState(false);

  const handleFilterChange = (type, value) => {
    setFilters((prevFilters) => ({
      ...prevFilters,
      [type]: prevFilters[type].includes(value)
        ? prevFilters[type].filter((filter) => filter !== value)
        : [...prevFilters[type], value],
    }));
    // Set page to current page after change filters
    setPage(0);
    setIsSearch(false);
  };

  const handleQuery = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        page: page + 1,
        limit: limit,
        ...filters,
        center: selectedCenter && [selectedCenter],
      };
      const res = await queryCourses(params);
      setCourse(res);
    } catch (err) {
      console.log("API error:", err);
    } finally {
      setLoading(false);
    }
  }, [filters, page, limit, selectedCenter]);

  useEffect(() => {
    setPage(0);
  }, [selectedCenter]);

  useEffect(() => {
    handleQuery();
  }, [handleQuery]);

  useEffect(() => {
    getAllCenters();
  }, [getAllCenters]);

  if (!course) {
    return (
      <div className="w-full flex justify-center items-center h-[100vh]">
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
    <div className="flex flex-col w-full">
      <Banner
        image="/images/program/banner.jpg"
        className="h-[190px] md:h-[344px]"
        title={center || "Tất cả các trung tâm "}
        description="Khoá đào tạo chuyên môn"
      />
      <ListProgram
        searchTerm={filters.searchTerm}
        filters={filters}
        course={course}
        page={page}
        totalPages={totalPages}
        setPage={setPage}
        handleFilterChange={handleFilterChange}
        isSearch={isSearch}
      />
    </div>
  );
}
