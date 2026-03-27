"use client";

import { useEffect, useState } from "react";
import Container from "@/components/Container";
import API from "@/configs/api";
import { useParams } from "next/navigation";

const Page = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`${API.wp}/posts/${id}`);
        const result = await res.json();
        console.log(result);
        setData(result);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [id]);

  return (
    <Container className="justify-center my-10 md:my-[50px]">
      <div className="flex flex-col md:w-[1000px]">
        <div>{data?.title?.rendered}</div>
        <div
          className=""
          dangerouslySetInnerHTML={{ __html: data?.content?.rendered }}
        />
      </div>
    </Container>
  );
};

export default Page;
