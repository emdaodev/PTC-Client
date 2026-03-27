"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { createCertificate, uploadFile } from "@/apis/certificate";
import toast from "react-hot-toast";
import { formedFiles } from "@/utils/file";
import InfoUser from "../infoUser";
import useGetParams from "@/hooks/useGetParams";
import { stepTabMap } from "@/constants/step";
import PhenikaaButton from "@/components/Button/button";

export default function Certificate_CME({ setActiveTab = () => {}, step, setStep, user }) {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm();

	const typeParam = useGetParams("type");
	const router = useRouter();

	const onSubmitUser = async (data) => {
		console.log("Form data submitted:", data);

		try {
			const formData = formedFiles(data.professional_certification);
			await uploadFile(formData).then(async (res) => {
				const imgId = res[0].id;
				const combinedData = {
					...data,
					professional_certification: imgId,
				};
				await createCertificate({
					type: typeParam.toUpperCase(),
					cme_info: combinedData,
				}).then((response) => {
					toast.success("Đăng ký thành công");
					setStep((prevStep) => {
						const newStep = prevStep + 1;
						const nextTab = stepTabMap[newStep];
						router.push(`?tab=${nextTab}&c=${response.id}`);
						setActiveTab(nextTab);
						return newStep;
					});
				});
			});
		} catch (error) {
			toast.error("Đăng ký thất bại");
			console.error("Error submitting user info:", error);
		}
	};

	const handleBack = () => {
		const prevStep = step - 1;
		setActiveTab(prevStep);
		router.push(`?tab=info`, { shallow: true });
	};

	return (
		<>
			<h3>Hồ sơ đăng kí</h3>
			<div>
				<InfoUser user={user} />
				<form onSubmit={handleSubmit(onSubmitUser)}>
					<div className="mt-6">
						<h5 className="font-bold mt-5">Thông tin khóa học</h5>
						<div className="flex flex-col md:flex-row md:gap-5 mt-2 md:mt-5">
							<div className="flex flex-col w-full">
								<div className="flex mb-3 items-center">
									<p className={`${errors.course ? "text-red-500" : ""} mr-3`}>
										Khóa học đăng kí *
									</p>
									{errors.course && (
										<p className="text-red-500 text-sm">
											{errors.course.message}
										</p>
									)}
								</div>
								<input
									type="text"
									placeholder="Khóa học đăng kí"
									{...register("course", {
										required: "Khóa học đăng kí là bắt buộc",
									})}
									className={`${
										errors.course ? "border-red-500" : ""
									} py-3 px-5 rounded-sm border-[1.5px] border-solid`}
								/>
							</div>
						</div>
						<div className="flex flex-col md:flex-row md:gap-5 mt-2 md:mt-5">
							<div className="flex flex-col w-full">
								<div className="flex mb-3 items-center">
									<p className={`${errors.price ? "text-red-500" : ""} mr-3`}>
										Số tiền *
									</p>
									{errors.price && (
										<p className="text-red-500 text-sm">
											{errors.price.message}
										</p>
									)}
								</div>
								<input
									type="number"
									placeholder="Số tiền"
									{...register("price", {
										required: "Số tiền là bắt buộc",
									})}
									className={`${
										errors.price ? "border-red-500" : ""
									} py-3 px-5 rounded-sm border-[1.5px] border-solid`}
								/>
							</div>
							<div className="flex flex-col w-full ">
								<div className="flex mb-3 items-center">
									<p
										className={`${
											errors.time_payment ? "text-red-500" : ""
										} mr-3`}>
										Ngày nộp tiền *
									</p>
									{errors.time_payment && (
										<p className="text-red-500 text-sm">
											{errors.time_payment.message}
										</p>
									)}
								</div>
								<input
									type="date"
									placeholder="Ngày nộp tiền"
									{...register("time_payment", {
										required: "Ngày nộp tiền là bắt buộc",
									})}
									className={`${
										errors.time_payment ? "border-red-500" : ""
									} py-[11px] px-5 rounded-sm border-[1.5px] border-solid`}
								/>
							</div>
						</div>
					</div>
					<div className="mt-6">
						<h5 className="font-bold mt-5">Thông tin chuyên môn</h5>
						<div className="flex flex-col md:flex-row md:gap-5 mt-2 md:mt-5">
							<div className="flex flex-col w-full">
								<div className="flex mb-3 items-center">
									<p
										className={`${
											errors.university_graduated ? "text-red-500" : ""
										} mr-3`}>
										Tốt nghiệp trường *
									</p>
									{errors.university_graduated && (
										<p className="text-red-500 text-sm">
											{errors.university_graduated.message}
										</p>
									)}
								</div>
								<input
									type="text"
									pattern="[A-Za-z\s]+"
									placeholder="Tốt nghiệp trường"
									{...register("university_graduated", {
										required: "Vui lòng nhập tốt nghiệp trường",
									})}
									className={`${
										errors.university_graduated ? "border-red-500" : ""
									} py-3 px-5 rounded-sm border-[1.5px] border-solid`}
								/>
							</div>
							<div className="flex flex-col w-full mt-3 md:mt-0">
								<div className="flex mb-3 items-center">
									<p
										className={`${
											errors.university_major ? "text-red-500" : ""
										} mr-3`}>
										Nghành tốt nghiệp đại học *
									</p>
									{errors.university_major && (
										<p className="text-red-500 text-sm">
											{errors.university_major.message}
										</p>
									)}
								</div>
								<input
									type="text"
									pattern="[A-Za-z\s]+"
									placeholder="Nghành tốt nghiệp đại học"
									{...register("university_major", {
										required: "Vui lòng nhập nghành tốt nghiệp đại học",
									})}
									className={`${
										errors.university_major ? "border-red-500" : ""
									} py-3 px-5 rounded-sm border-[1.5px] border-solid`}
								/>
							</div>
						</div>
						<div className="flex flex-col md:flex-row md:gap-5 mt-3 md:mt-5">
							<div className="flex flex-col w-full">
								<div className="flex mb-3 items-center">
									<p
										className={`${
											errors.year_graduated ? "text-red-500" : ""
										} mr-3`}>
										Năm tốt nghiệp *
									</p>
									{errors.year_graduated && (
										<p className="text-red-500 text-sm">
											{errors.year_graduated.message}
										</p>
									)}
								</div>
								<input
									type="number"
									placeholder="Năm tốt nghiệp"
									{...register("year_graduated", {
										required: "Vui lòng nhập năm tốt nghiệp",
										min: {
											value: 1900,
											message: "Năm tối thiểu là 1900",
										},
										max: {
											value: new Date().getFullYear(),
											message: "Năm không được lớn hơn năm hiện tại",
										},
									})}
									className={`${
										errors.year_graduated ? "border-red-500" : ""
									} py-3 px-5 rounded-sm border-[1.5px] border-solid`}
								/>
							</div>
							<div className="flex flex-col w-full mt-3 md:mt-0">
								<div className="flex mb-3 items-center">
									<p
										className={`${
											errors.current_level ? "text-red-500" : ""
										} mr-3`}>
										Trình độ chuyên môn hiện tại *
									</p>
									{errors.current_level && (
										<p className="text-red-500 text-sm">
											{errors.current_level.message}
										</p>
									)}
								</div>
								<input
									type="text"
									pattern="[A-Za-z\s]+"
									placeholder="Trình độ chuyên môn hiện tại"
									{...register("current_level", {
										required: "Vui lòng nhập trình độ chuyên môn hiện tại",
									})}
									className={`${
										errors.current_level ? "border-red-500" : ""
									} py-3 px-5 rounded-sm border-[1.5px] border-solid`}
								/>
							</div>
						</div>
					</div>
					<div className="mt-6">
						<h5 className="font-bold mt-5">Thông tin công việc</h5>
						<div className="flex flex-col md:flex-row md:gap-5 mt-2 md:mt-5">
							<div className="flex flex-col w-full mb-4 md:mb-0">
								<div className="flex mb-3 items-center">
									<p className={`${errors.workplace ? "text-red-500" : ""} mr-3`}>
										Cơ quan công tác *
									</p>
									{errors.workplace && (
										<p className="text-red-500 text-sm">
											{errors.workplace.message}
										</p>
									)}
								</div>
								<input
									type="text"
									placeholder="Cơ quan công tác"
									{...register("workplace", {
										required: "Vui lòng nhập thông tin Cơ quan công tác",
									})}
									className={`${
										errors.workplace ? "border-red-500" : ""
									} py-3 px-5 rounded-sm border-[1.5px] border-solid w-full`}
								/>
							</div>
							<div className="flex flex-col w-full mb-4 md:mb-0">
								<div className="flex mb-3 items-center">
									<p
										className={`${
											errors.workplace_address ? "text-red-500" : ""
										} mr-3`}>
										Địa chỉ cơ quan *
									</p>
									{errors.workplace_address && (
										<p className="text-red-500 text-sm">
											{errors.workplace_address.message}
										</p>
									)}
								</div>
								<input
									type="text"
									placeholder="Địa chỉ cơ quan"
									{...register("workplace_address", {
										required: "Vui lòng nhập địa chỉ cơ quan",
									})}
									className={`${
										errors.workplace_address ? "border-red-500" : ""
									} py-3 px-5 rounded-sm border-[1.5px] border-solid w-full`}
								/>
							</div>
						</div>
						<div className="flex flex-col md:flex-row md:gap-5 md:mt-3">
							<div className="flex flex-col w-full mb-4 md:mb-0">
								<div className="flex mb-3 items-center">
									<p
										className={`${
											errors.field_work ? "text-red-500" : ""
										} mr-3`}>
										Chuyên nghành công tác *
									</p>
									{errors.field_work && (
										<p className="text-red-500 text-sm">
											{errors.field_work.message}
										</p>
									)}
								</div>
								<input
									type="text"
									pattern="[A-Za-z\s]+"
									placeholder="Chuyên nghành công tác"
									{...register("field_work", {
										required: "Vui lòng nhập chuyên nghành công tác",
									})}
									className={`${
										errors.field_work ? "border-red-500" : ""
									} py-3 px-5 rounded-sm border-[1.5px] border-solid w-full`}
								/>
							</div>
							<div className="flex flex-col w-full mb-4 md:mb-0">
								<div className="flex mb-3 items-center">
									<p
										className={`${
											errors.professional_certification ? "text-red-500" : ""
										} mr-3`}>
										Chứng chỉ hành nghề *
									</p>
									{errors.professional_certification && (
										<p className="text-red-500 text-sm">
											{errors.professional_certification.message}
										</p>
									)}
								</div>
								<input
									accept=".png, .jpg, .jpeg"
									type="file"
									placeholder="Chứng chỉ hành nghề"
									{...register("professional_certification", {
										required: "Vui lòng nhập chứng chỉ hành nghề",
									})}
									className={`${
										errors.professional_certification ? "border-red-500" : ""
									} py-[9px] px-5 rounded-sm border-[1.5px] border-solid w-full`}
								/>
							</div>
						</div>
					</div>

					<div className="flex justify-between items-center mt-[100px]">
						<PhenikaaButton onClick={handleBack} title="Trở lại" type="outline1" />
						<PhenikaaButton
							title="Đăng kí"
							type="primary"
							buttonType="submit"
						/>
					</div>
				</form>
			</div>
		</>
	);
}
