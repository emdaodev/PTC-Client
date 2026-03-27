import { Courses } from "@/components/ListProgram/Section";
import { CheckBoxGroup } from "@/components/ListProgram/Checkbox";
import { Pagination } from "@/components/ListProgram/Pagination";
import Image from "next/image";
import { useEffect, useState } from "react";
import Container from "@/components/Container";
import { getCategories } from "@/apis/category";
import Nodata from "@/app/(home)/nodata";

export const ListProgram = ({
  searchTerm,
  filters,
  course,
  page,
  totalPages,
  isSearch,
  setPage,
  handleSearchChange,
  handleClickSearch,
  handleFilterChange,
}) => {
  const [toggle, setToggle] = useState(false);
  const [listCategory, setListCategory] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getCategories();
        setListCategory(res);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  const checkBoxCategory = listCategory.map((category) => ({
    label: category.name,
    value: category.id,
  }));

  const handleToggle = () => {
    setToggle(!toggle);
  };

  console.log(course);

  return (
    <Container>
      <div className="flex flex-col w-full md:my-[100px]">
        <div className="flex w-full flex-col md:flex-row md:justify-between md:gap-[100px] gap-[50px]">
          {/* Section 1 */}
          <div className="flex justify-start w-full md:w-auto">
            <div className="flex flex-col md:w-[220px] w-full justify-start items-start gap-y-[40px]">
              {/* For mobile layout */}
              <div
                className="flex py-3 px-5 w-full md:h-14 min:h-[50px] justify-between items-center cursor-pointer md:hidden shadow-sm"
                onClick={handleToggle}
              >
                <div className="flex justify-start items-center gap-3">
                  <div className="flex justify-center items-center gap-3">
                    <Image
                      src="/images/icons/filterProg.svg"
                      className="w-5 h-[22px] relative"
                      width={20}
                      height={22}
                      alt="filter"
                    />
                    <h4 className="text-black">Chương trình lọc</h4>
                  </div>
                </div>
                <Image
                  src="/images/icons/details_course/up-arrow.svg"
                  className="w-[10px] h-[5px]"
                  width={10}
                  height={5}
                  alt="arrow"
                />
              </div>

              {toggle && (
                <div
                  className={`flex flex-col gap-y-10 md:hidden px-5 md:px-0 transition-transform duration-1000 ease-in-out transform ${
                    toggle ? "translate-x-0" : "-translate-x-full"
                  }`}
                >
                  <CheckBoxGroup
                    title="Trình độ"
                    labels={[
                      { label: "Fresher", value: 0 },
                      { label: "Junior", value: 1 },
                      { label: "Senior", value: 2 },
                    ]}
                    type="level"
                    handleFilterChanged={handleFilterChange}
                    filters={filters}
                  />
                  <CheckBoxGroup
                    title="Thời gian"
                    labels={[
                      { label: "Từ 1 đến 7 tháng tới", value: "1,7" },
                      { label: "Từ 2 đến 5 tháng tới", value: "2,5" },
                      { label: "Từ 1 đến 5 tháng tới", value: "1,5" },
                    ]}
                    type="duration"
                    handleFilterChanged={handleFilterChange}
                    filters={filters}
                  />

                  <CheckBoxGroup
                    title="Danh mục"
                    labels={checkBoxCategory}
                    type="category"
                    handleFilterChanged={handleFilterChange}
                    filters={filters}
                  />
                </div>
              )}

              <div className="flex justify-center items-center relative md:ml-0 ml-5">
                <input
                  placeholder="Tìm kiếm chương trình"
                  className="flex w-full h-[51px] px-5 pr-9 py-4 bg-white rounded border border-black/30 justify-between items-center focus:ring-1 ring-black"
                  defaultValue={searchTerm || ""}
                  onChange={handleSearchChange}
                />
                <Image
                  className="absolute right-3 w-[20px] h-[20px]"
                  src="/images/icons/search.svg"
                  width={20}
                  height={20}
                  alt="search"
                  onClick={handleClickSearch}
                />
              </div>
              <div className="md:flex justify-center items-center gap-3 hidden">
                <Image
                  src="/images/icons/filterProg.svg"
                  className="w-5 h-[22px] relative"
                  width={20}
                  height={22}
                  alt="filter"
                />
                <h4 className="text-black">Chương trình lọc</h4>
              </div>
              <div className="md:flex flex-col gap-y-10 hidden">
                <CheckBoxGroup
                  title="Trình độ"
                  labels={[
                    { label: "Fresher", value: 0 },
                    { label: "Junior", value: 1 },
                    { label: "Senior", value: 2 },
                  ]}
                  type="level"
                  handleFilterChanged={handleFilterChange}
                  filters={filters}
                />
                <CheckBoxGroup
                  title="Thời gian"
                  labels={[
                    { label: "Từ 1 đến 7 tháng tới", value: "1,7" },
                    { label: "Từ 2 đến 5 tháng tới", value: "2,5" },
                    { label: "Từ 1 đến 5 tháng tới", value: "1,5" },
                  ]}
                  type="duration"
                  handleFilterChanged={handleFilterChange}
                  filters={filters}
                />

                <CheckBoxGroup
                  title="Danh mục"
                  labels={checkBoxCategory}
                  type="category"
                  handleFilterChanged={handleFilterChange}
                  filters={filters}
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col w-full md:w-full gap-10 px-5 md:px-0">
            {course?.results?.map((item, index) => (
              <Courses
                totalResults={course.totalResults}
                key={index}
                bgImage={item.avatar?.path}
                btnText={item.category.name}
                title={item.name}
                time_start={item.time_start}
                time_apply={item.time_apply}
                time_end={item.time_end}
                description={item.description}
                programId={item.id}
                categoryId={item.category.id}
              />
            ))}
            {course?.results.length === 0 && <Nodata />}
          </div>
        </div>
        {!isSearch && (
          <div className="w-full flex justify-center items-center">
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </div>
        )}
      </div>
    </Container>
  );
};
