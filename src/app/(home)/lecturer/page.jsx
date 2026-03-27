"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ProgramBanner } from "@/components/ListProgram/Banner";
import { getLectures } from "@/apis/user";
import Banner from "@/components/Banner";
import Container from "@/components/Container";

const LecturerPage = () => {
	const [lectures, setLectures] = useState([]);

	const fetchLectures = useCallback(async () => {
		try {
			const params = { role: "lecturer", limit: 8 };
			const res = await getLectures(params);
			setLectures(res.results);
		} catch (error) {
			console.log(error);
		}
	});

	useEffect(() => {
		fetchLectures();
	}, []);

	return (
		<div className="flex flex-col w-full">
			<Banner
				image="/images/program/banner.jpg"
				className="h-[190px] md:h-[344px]"
				title="Đội ngũ giảng dạy giàu kinh nghiệm"
				description="Đội ngũ giảng viên của chúng tôi"
			/>
		   <Container className="md:my-[100px] sm:my-[60px] my-[40px]">
		   	 <div className="grid md:grid-cols-4 sm:grid-cols-2 ">
					{lectures.length > 0 &&
						lectures.map((l, index) => {
							return (
								<div
									className="flex flex-wrap justify-end w-full"
									key={index}
									style={{
										backgroundImage: `url("/images/lectures/lec1.jpg")`,
										height: "520px",
										backgroundRepeat: "no-repeat",
										backgroundSize: "cover",
										backgroundPosition: "center",
									}}>
									<div
										className="flex flex-col p-8 bg-gradient-to-b from-customDark via-customMid to-customEnd justify-end items-start gap-3 w-full text-white">
										<h3>{l.name}</h3>
										<p>{l.email}</p>
										<div className="flex justify-start items-center gap-2">
											<button>
												<Link href={`/lecturer/${l.code}`}>
													<h6 className="text-orange font-semibold">
														Xem chi tiết
													</h6>
												</Link>
											</button>
											<img
												src="/images/icons/orange-right.svg"
												className="w-[9.50px] h-[7.63px]"
												width={9.5}
												height={7.63}
												alt="lecturer"
											/>
										</div>
									</div>
								</div>
							);
						})}
				</div>
		   </Container>
		</div>
	);
};

export default LecturerPage;
