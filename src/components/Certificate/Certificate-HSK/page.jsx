"use client";

import { createCertificate } from "@/apis/certificate";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import toast from "react-hot-toast";
import InfoUser from "../infoUser";
import useGetParams from "@/hooks/useGetParams";
import PhenikaaButton from "@/components/Button/button";

export default function Certificate_HSK({ setActiveTab = () => {}, setStep, user }) {
    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = useForm();

    const typeParam = useGetParams("type");
    const router = useRouter();

    const options = [
        { value: "HSK1", label: "HSK1" },
        { value: "HSK2", label: "HSK2" },
        { value: "HSK3", label: "HSK3" },
        { value: "HSK4", label: "HSK4" },
        { value: "HSK5", label: "HSK5" },
        { value: "HSK6", label: "HSK6" },
    ];

    const onSubmitHSK = async (data) => {
        try {
            const res = await createCertificate({
                type: typeParam.toUpperCase(),
                hsk_info: {
                    ...data,
                    register: data.register.value,
                },
            });
            toast.success("Đăng ký thành công");

            setStep((prevStep) => prevStep + 1);
            setActiveTab((prevStep) => prevStep + 1);
            router.push(`?tab=confirm&c=${res.id}`);
        } catch (error) {
            toast.error("Đăng ký thất bại");
            console.error("Error submitting user info:", error);
        }
    };

    const handleBack = () => {
        setActiveTab((prevStep) => prevStep - 1);
        router.push(`?tab=info`);
    };

    return (
        <div>
            <h3>Hồ sơ đăng kí</h3>
            <InfoUser user={user} />
            <form onSubmit={handleSubmit(onSubmitHSK)}>
                <div className="flex flex-col w-full mt-3">
                    <div className="flex mb-3  items-center">
                        <p
                            className={`${
                                errors.chinese_name ? "text-red-500" : ""
                            } mr-3 label-input`}>
                            Họ và tên(Tiếng trung) *
                        </p>
                        {errors.chinese_name && (
                            <p className="text-red-500 text-sm">{errors.chinese_name.message}</p>
                        )}
                    </div>
                    <input
                        type="text"
                        placeholder="Họ và tên(Tiếng trung)"
                        {...register("chinese_name", {
                            required: "Họ và tên(Tiếng trung) là bắt buộc",
                        })}
                        className={`${
                            errors.chinese_name ? "border-red-500" : ""
                        } py-3 px-5 rounded-sm border-[1.5px] border-solid`}
                    />
                </div>
                <div className="flex flex-col md:flex-row md:gap-5 mt-3 ">
                    <div className="flex flex-col w-full">
                        <div className="flex mb-3 items-center">
                            <p className={`${errors.chinese_duration ? "text-red-500" : ""} mr-3`}>
                                Nơi đăng kí *
                            </p>
                            {errors.chinese_duration && (
                                <p className="text-red-500 text-sm">
                                    {errors.chinese_duration.message}
                                </p>
                            )}
                        </div>
                        <input
                            type="text"
                            placeholder="Nơi đăng kí"
                            {...register("chinese_duration", {
                                required: "Vui lòng nhập Nơi đăng kí",
                            })}
                            className={`${
                                errors.chinese_duration ? "border-red-500" : ""
                            } py-3 px-5 rounded-sm border-[1.5px] border-solid`}
                        />
                    </div>
                    <div className="flex flex-col w-full">
                        <div className="flex mb-3 mt-3 md:mt-0 items-center">
                            <p
                                className={`${
                                    errors.register ? "text-red-500" : ""
                                } mr-3 label-input`}>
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
                                        instanceId="select-shk"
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
                </div>

                <div className="flex justify-between items-center mt-[100px]">
                    <PhenikaaButton onClick={handleBack} title="Trở lại" type="outline1" />
                    <PhenikaaButton title="Đăng kí" type="primary" buttonType="submit" />
                </div>
            </form>
        </div>
    );
}
