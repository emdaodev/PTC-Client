"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { createCertificate, uploadFile } from "@/apis/certificate";
import toast from "react-hot-toast";
import { formedFiles } from "@/utils/file";
import Image from "next/image";
import { omit } from "lodash";
import InfoUser from "../infoUser";
import useGetParams from "@/hooks/useGetParams";
import { stepTabMap } from "@/constants/step";
import PhenikaaButton from "@/components/Button/button";

export default function Certificate_CNTT({ setActiveTab = () => {}, step, setStep, user }) {
    const {
        register,
        setValue,
        handleSubmit,
        clearErrors,
        formState: { errors },
        unregister,
    } = useForm({ mode: "onBlur" });
    const router = useRouter();
    const [registerBasic, setRegisterBasic] = useState(null);
    const [registerInternational, setRegisterInternational] = useState(null);
    const [uploadedImage, setUploadedImage] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const typeParam = useGetParams("type");

    useEffect(() => {
        if (registerBasic !== null || registerInternational !== null) {
            clearErrors("register_basic");
            clearErrors("register_international");
            unregister("register_basic");
            unregister("register_international");
        } else {
            register("register_basic", {
                required: "Vui lòng chọn 1 trong 2 loại đăng kí",
            });
            register("register_international", {
                required: "Vui lòng chọn 1 trong 2 loại đăng kí",
            });
        }
    }, [registerBasic, registerInternational, clearErrors, register, unregister]);

    const handleBasicChange = (value) => {
        setRegisterBasic(value);
        setValue("register_basic");
        clearErrors("register_basic");
    };

    const handleInternationalChange = (value) => {
        setRegisterInternational(value);
        setValue("register_international");
        clearErrors("register_international");
    };

    const handleFileUpload = (event) => {
        const file = event.target.files[0];
        if (file && file.type.startsWith("image/")) {
            setUploadedImage(URL.createObjectURL(file));
        }
        clearErrors("photo");
    };

    const handleOpenModal = () => {
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };
    const handleDeleteImage = () => {
        setValue("photo", null);
        setUploadedImage(null);
    };

    useEffect(() => {
        const handleClickOutsideModal = (event) => {
            const modal = document.getElementById("modal-container");

            if (modal && !modal.contains(event.target)) {
                setIsModalOpen(false);
            }
        };

        if (isModalOpen) {
            document.addEventListener("mousedown", handleClickOutsideModal);
        } else {
            document.removeEventListener("mousedown", handleClickOutsideModal);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutsideModal);
        };
    }, [isModalOpen]);

    const onSubmitUser = async (data) => {
        try {
            const { photo, register_basic, register_international, ...rest } = data;

            const formData = formedFiles(photo);
            await uploadFile(formData).then(async (res) => {
                const imgId = res[0].id;
                if (registerBasic !== null || registerInternational !== null) {
                    const cleanedData = omit(rest, ["register_basic", "register_international"]);
                    const sendData = {
                        ...cleanedData,
                        photo: imgId,
                        ...(registerBasic !== null ? { register_basic: registerBasic } : {}),
                        ...(registerInternational !== null
                            ? { register_international: registerInternational }
                            : {}),
                    };

                    let submissionData = {
                        type: typeParam.toUpperCase(),
                        cntt_info: sendData,
                    };

                    await createCertificate(submissionData).then((response) => {
                        toast.success("Đăng ký thành công");
                        setStep((prevStep) => {
                            const newStep = prevStep + 1;
                            const nextTab = stepTabMap[newStep];
                            router.push(`?tab=${nextTab}&c=${response.id}`);
                            setActiveTab(nextTab);
                            return newStep;
                        });
                    });
                }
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

            <InfoUser user={user} />
            <form onSubmit={handleSubmit(onSubmitUser)}>
                <div className="mt-5">
                    <h5 className="font-bold my-5">
                        Bản sao thẻ sinh viên/nhân viên của trường Phenikaa
                    </h5>
                    <div className="flex flex-col w-full mb-3">
                        <p className={`${errors.photo ? "text-red-500" : ""}`}>
                            Mặt trước thẻ sinh viên trường Phenikaa *
                        </p>
                        {errors.photo && (
                            <p className="text-red-500 text-sm">{errors.photo.message}</p>
                        )}
                    </div>
                    <input
                        accept=".png, .jpg, .jpeg"
                        type="file"
                        placeholder="Mặt trước thẻ sinh viên trường Phenikaa"
                        {...register("photo", {
                            required: "Vui lòng nhập mặt trước thẻ sinh viên trường Phenikaa",
                        })}
                        onChange={handleFileUpload}
                        className={`${
                            errors.photo ? "border-red-500" : ""
                        } py-3 px-5 border border-gray-300 rounded-md w-full sm:w-auto`}
                    />
                </div>

                {uploadedImage && (
                    <div className="relative mt-4 w-full max-w-[400px] h-[300px]">
                        <img
                            src={uploadedImage}
                            alt="Uploaded"
                            className="object-cover w-full h-full rounded-lg shadow-md"
                            style={{ filter: "brightness(90%)", objectFit: "cover" }}
                        />
                        <div
                            id="modal-container"
                            className="absolute inset-0 flex items-center justify-center z-10">
                            <div className="flex space-x-3">
                                <Image
                                    src="/images/icons/certificate/eye.svg"
                                    width={30}
                                    height={30}
                                    className="w-8 h-8 cursor-pointer"
                                    onClick={handleOpenModal}
                                    alt="eye"
                                />
                                <Image
                                    src="/images/icons/certificate/trash.svg"
                                    width={30}
                                    height={30}
                                    className="w-8 h-8 cursor-pointer"
                                    onClick={handleDeleteImage}
                                    alt="trash"
                                />
                            </div>
                        </div>
                    </div>
                )}

                <div className="mt-5 flex flex-col sm:flex-row lg:flex-col lg:space-x-0 lg:space-y-8">
                    <div className="sm:w-1/2 lg:w-full">
                        <div className="flex items-center">
                            <h5
                                className={`${
                                    errors.register_basic ? "text-red-500" : ""
                                } font-bold pr-4 mb-5`}>
                                Đăng kí cơ bản *
                            </h5>
                            {errors.register_basic && (
                                <p className="text-red-500">{errors.register_basic.message}</p>
                            )}
                        </div>
                        <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0">
                            <div className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    id="basic-on-thi"
                                    checked={registerBasic === 0}
                                    onChange={() =>
                                        handleBasicChange(registerBasic === 0 ? null : 0)
                                    }
                                />
                                <label htmlFor="basic-on-thi" className="text-sm font-medium">
                                    Ôn thi
                                </label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    id="basic-thi"
                                    checked={registerBasic === 1}
                                    onChange={() =>
                                        handleBasicChange(registerBasic === 1 ? null : 1)
                                    }
                                />
                                <label htmlFor="basic-thi" className="text-sm font-medium">
                                    Thi
                                </label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    id="basic-on-thi-thi"
                                    checked={registerBasic === 2}
                                    onChange={() =>
                                        handleBasicChange(registerBasic === 2 ? null : 2)
                                    }
                                />
                                <label htmlFor="basic-on-thi-thi" className="text-sm font-medium">
                                    Ôn thi + Thi
                                </label>
                            </div>
                        </div>
                    </div>

                    <div className="sm:w-1/2 lg:w-full certificate_internation">
                        <div className="flex items-center">
                            <h5
                                className={`${
                                    errors.register_international ? "text-red-500" : ""
                                } font-bold mb-5 pr-4`}>
                                Đăng kí quốc tế *
                            </h5>
                            {errors.register_international && (
                                <p className="text-red-500">
                                    {errors.register_international.message}
                                </p>
                            )}
                        </div>
                        <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0">
                            <div className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    id="intl-on-thi"
                                    checked={registerInternational === 0}
                                    onChange={() =>
                                        handleInternationalChange(
                                            registerInternational === 0 ? null : 0
                                        )
                                    }
                                />
                                <label htmlFor="intl-on-thi" className="text-sm font-medium">
                                    Ôn thi
                                </label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    id="intl-thi"
                                    checked={registerInternational === 1}
                                    onChange={() =>
                                        handleInternationalChange(
                                            registerInternational === 1 ? null : 1
                                        )
                                    }
                                />
                                <label htmlFor="intl-thi" className="text-sm font-medium">
                                    Thi
                                </label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    id="intl-on-thi-thi"
                                    checked={registerInternational === 2}
                                    onChange={() =>
                                        handleInternationalChange(
                                            registerInternational === 2 ? null : 2
                                        )
                                    }
                                />
                                <label htmlFor="intl-on-thi-thi" className="text-sm font-medium">
                                    Ôn thi + Thi
                                </label>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-5">
                    <h5 className="font-bold mt-5">Thông tin công việc</h5>
                    <div className="flex flex-col w-full mt-3">
                        <div className="flex mb-3 items-center">
                            <p className={`${errors.work_unit ? "text-red-500" : ""} mr-3`}>
                                Đơn vị công tác *
                            </p>
                            {errors.work_unit && (
                                <p className="text-red-500 text-sm">{errors.work_unit.message}</p>
                            )}
                        </div>
                        <input
                            type="text"
                            placeholder="Đơn vị công tác của bạn tại Phenikaa"
                            {...register("work_unit", {
                                required: "Đơn vị công tác là bắt buộc",
                            })}
                            className={`${
                                errors.work_unit ? "border-red-500" : ""
                            } py-3 px-5 rounded-sm border-[1.5px] border-solid`}
                        />
                    </div>
                </div>

                <div className="flex justify-between items-center mt-[100px]">
                    <PhenikaaButton onClick={handleBack} title="Trở lại" type="outline1" />
                    <PhenikaaButton title="Đăng kí" type="primary" buttonType="submit" />
                </div>
            </form>

            {isModalOpen && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
                    <div className="bg-white p-5 rounded-lg shadow-lg relative max-w-[90vw] max-h-[90vh]">
                        <Image
                            src="/images/icons/certificate/clear.svg"
                            width={45}
                            height={45}
                            alt="Close"
                            className="w-[45px] h-[45px] absolute top-2 right-2 cursor-pointer"
                            onClick={handleCloseModal}
                        />
                        <img
                            src={uploadedImage}
                            alt="Full View"
                            className="w-full h-full object-contain"
                            style={{
                                maxHeight: "calc(100vh - 2rem)",
                                maxWidth: "calc(100vw - 2rem)",
                            }}
                        />
                    </div>
                </div>
            )}
        </>
    );
}
