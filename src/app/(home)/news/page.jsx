"use client";

import { useState } from "react";
import Banner from "@/components/Banner";
import News from "@/components/new/page";

const Page = () => {
    const [data, setData] = useState([]);
    const [page, setPage] = useState(0);
    const [limit] = useState(12);
    const [filters, setFilters] = useState({
        category: [],
    });
    const totalPages = Math.ceil(data.length / limit);

    const handleFilterChanges = (type, value) => {
        setFilters((prevFilters) => ({
            ...prevFilters,
            [type]: prevFilters[type].includes(value)
                ? prevFilters[type].filter((filter) => filter !== value)
                : [...prevFilters[type], value],
        }));
        setPage(0);
    };

    return (
        <div className="flex flex-col w-full">
            <Banner
                image="/images/program/banner.jpg"
                className="h-[190px] md:h-[344px]"
                title={"Khám phá những tin tức hàng đầu hôm nay"}
                description="Tin tức mới nhất"
            />
            <News
                totalPages={totalPages}
                newImage={data?.yoast_head_json?.og_image?.[0]?.url}
                newId={data?.id}
                data={data}
                handleFilterChanges={handleFilterChanges}
                page={page}
                setData={setData}
                setPage={setPage}
                filters={filters}
                limit={limit}
            />
        </div>
    );
};

export default Page;
