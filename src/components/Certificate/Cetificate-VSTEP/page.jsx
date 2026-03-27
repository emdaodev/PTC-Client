"use client";

import { useRouter } from "next/navigation";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { createCertificate } from "@/apis/certificate";
import toast from "react-hot-toast";
import Select from "react-select";
import InfoUser from "../infoUser";
import useGetParams from "@/hooks/useGetParams";
import PhenikaaButton from "@/components/Button/button";

export default function Certificate_VSTEP({ setActiveTab = () => {}, setStep, user }) {
    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = useForm();
    const typeParam = useGetParams("type");
    const router = useRouter();

    const onSubmitVSTEP = async (data) => {
        console.log("Form data submitted:", data);

        try {
            const res = await createCertificate({
                type: typeParam.toUpperCase(),
                vstep_info: {
                    ...data,
                    register: data.register.value,
                },
            });
            toast.success("Đăng ký thành công");
            console.log("Certificate creation response:", res);
            setStep((prevStep) => prevStep + 1);
            setActiveTab((prevStep) => prevStep + 1);
            router.push(`?tab=confirm&c=${res.id}`);
        } catch (error) {
            toast.error("Đăng ký thất bại");
            console.error("Error submitting user info:", error);
        }
    };

    const handleBack = () => {
        setActiveTab((per) => per - 1);
        router.push(`?tab=info`, { shallow: true });
    };

    const options = [
        { value: "B1", label: "B1" },
        { value: "B2", label: "B2" },
        { value: "C1", label: "C1" },
    ];

    return (
        <>
            <h3>Hồ sơ đăng kí</h3>
            <InfoUser user={user} />
            <form onSubmit={handleSubmit(onSubmitVSTEP)}>
                <div className="flex flex-col md:flex-row md:gap-5 mt-2 md:mt-5">
                    <div className="flex flex-col w-full">
                        <div className="flex mb-3 items-center">
                            <p className={`${errors.register ? "text-red-500" : ""} mr-3`}>
                                Chứng chỉ đăng kí *
                            </p>
                            {errors.register && (
                                <p className="text-red-500 text-sm">{errors.register.message}</p>
                            )}
                        </div>
                        <div className="relative">
                            <Controller
                                name="register"
                                control={control}
                                rules={{ required: "Vui lòng chọn loại chứng chỉ" }}
                                render={({ field }) => (
                                    <Select
                                        {...field}
                                        instanceId="select-vstep"
                                        options={options}
                                        styles={{
                                            control: (provided) => ({
                                                ...provided,
                                                border: errors.register
                                                    ? "1.5px solid red"
                                                    : "1.5px solid #e5e7eb",
                                                fontSize: "16px",
                                                height: "51px",
                                            }),
                                        }}
                                    />
                                )}
                            />
                        </div>
                    </div>

                    <div className="flex flex-col w-full">
                        <div className="flex mb-3 mt-3 md:mt-0 items-center">
                            <p
                                className={`${
                                    errors.contact ? "text-red-500" : ""
                                } mr-3 label-input`}>
                                Liên hệ *
                            </p>
                            {errors.contact && (
                                <p className="text-red-500 text-sm">{errors.contact.message}</p>
                            )}
                        </div>
                        <input
                            type="text"
                            placeholder="Liên hệ"
                            {...register("contact", {
                                required: "Liên hệ là bắt buộc",
                            })}
                            className={`${
                                errors.contact ? "border-red-500" : ""
                            } py-3 px-5 rounded-sm border-[1.5px] border-solid`}
                        />
                    </div>
                </div>
                <div className="flex flex-col md:flex-row md:gap-5 mt-2 md:mt-5">
                    <div className="flex flex-col w-full">
                        <div className="flex mb-3 items-center">
                            <p className={`${errors.workplace_school ? "text-red-500" : ""} mr-3`}>
                                Trường học *
                            </p>
                            {errors.workplace_school && (
                                <p className="text-red-500 text-sm">
                                    {errors.workplace_school.message}
                                </p>
                            )}
                        </div>
                        <input
                            type="text"
                            placeholder="Trường học"
                            {...register("workplace_school", {
                                required: "Trường học là bắt buộc",
                            })}
                            className={`${
                                errors.workplace_school ? "border-red-500" : ""
                            } py-3 px-5 rounded-sm border-[1.5px] border-solid`}
                        />
                    </div>
                </div>

                <div className="flex justify-between items-center mt-[100px]">
                    <PhenikaaButton onClick={handleBack} title="Trở lại" type="outline1" />
                    <PhenikaaButton title="Đăng kí" type="primary" buttonType="submit" />
                </div>
            </form>
        </>
    );
}
