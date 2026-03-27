"use client";
import React, { useEffect, useState } from "react";
import Container from "../Container";
import API from "@/configs/api";
import { CheckBoxGroup } from "../ListProgram/Checkbox";
import Image from "next/image";
import PhenikaaButton from "../Button/button";
import { IconChevronRight } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { Pagination } from "../ListProgram/Pagination";
import Nodata from "@/app/(home)/nodata";

const News = ({
    data,
    setData,
    handleFilterChanges,
    filters,
    totalPages,
    page,
    setPage,
    limit,
}) => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);

    const router = useRouter();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch(`${API.wp}/posts?_embed`);
                const res_ca = await fetch(`${API.wp}/categories`);
                const result = await res.json();
                const result_ca = await res_ca.json();
                console.log(result);

                setData(result);
                setCategories(result_ca);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };

        fetchData();
    }, []);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                let params = new URLSearchParams({
                    page: page + 1,
                    per_page: limit,
                });

                if (filters.category.length > 0) {
                    params.append("categories", filters.category.join(","));
                }

                const res = await fetch(`${API.wp}/posts?_embed&${params}`);
                const result = await res.json();
                setData(result);
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [filters, page, limit]);

    const checkBoxCategorys = categories.map((category) => ({
        label: category.name,
        value: category.id,
    }));

    const handleLearnMore = (newId) => {
        router.push(`/news/${newId}`);
    };

    return (
        <div className="w-full">
            <Container>
                <div className="flex flex-col my-[100px] w-full">
                    <div className="flex flex-col md:flex-row md:gap-[100px] gap-[50px] w-full">
                        <div className="flex flex-col justify-start w-[220px] flex-shrink-0">
                            <div className="flex flex-col gap-y-[40px] w-full">
                                <div className="flex justify-start items-center gap-3 w-full">
                                    <Image
                                        src="/images/icons/filterProg.svg"
                                        className="w-5 h-[22px] relative"
                                        width={20}
                                        height={22}
                                        alt="filter"
                                    />
                                    <h4 className="text-black">Chương trình lọc</h4>
                                </div>
                                <div className="w-full">
                                    <CheckBoxGroup
                                        title="Danh mục"
                                        labels={checkBoxCategorys}
                                        type="category"
                                        handleFilterChanged={handleFilterChanges}
                                        filters={filters}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col w-full md:w-full gap-10 md:px-0">
                            {loading ? (
                                <div>Loading...</div>
                            ) : (
                                <>
                                    {data?.length > 0 ? (
                                        data.map((item, index) => {
                                            // Tìm danh mục dựa trên id
                                            const category = categories.find(
                                                (cat) => cat.id === item.categories[0]
                                            );

                                            return (
                                                <div
                                                    key={index}
                                                    className="flex md:flex-row flex-col border shadow-md">
                                                    <div>
                                                        <img
                                                            src={
                                                                item.yoast_head_json?.og_image?.[0]
                                                                    ?.url
                                                                    ? item.yoast_head_json
                                                                          .og_image[0].url
                                                                    : "/images/program-detail/default.png"
                                                            }
                                                            className="md:w-[390px] w-full md:h-[280px] h-[260px] object-cover"
                                                            alt="news image"
                                                        />
                                                    </div>
                                                    <div className="flex flex-col md:flex-row justify-between items-center md:px-10 px-5 md:py-0 py-7 w-full h-full">
                                                        <div className="flex flex-col justify-center items-start gap-6 mb-10 md:mb-0 md:mr-14 w-full">
                                                            <button className="flex h-[27px] bg-white px-3 py-1 rounded border border-black/opacity-25 justify-center items-center">
                                                                <h6 className="font-semibold">
                                                                    {category
                                                                        ? category.name
                                                                        : "Uncategorized"}
                                                                </h6>
                                                            </button>
                                                            <div className="flex flex-col justify-center items-start">
                                                                <h4 className="text-orange line-clamp-2">
                                                                    {item?.yoast_head_json.title}
                                                                </h4>
                                                            </div>
                                                            <div className="flex flex-row md:flex-col gap-5 w-full">
                                                                <PhenikaaButton
                                                                    onClick={() =>
                                                                        handleLearnMore(item?.id)
                                                                    }
                                                                    title="Xem thêm"
                                                                    type="secondary"
                                                                    icon={IconChevronRight}
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })
                                    ) : (
                                        <Nodata />
                                    )}
                                </>
                            )}
                        </div>
                    </div>

                    {!loading && data?.length > 0 && (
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
        </div>
    );
};

export default News;
