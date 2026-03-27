import React, { useEffect, useState } from "react";
import { convertDateTimeString } from "@/utils/config/convert-data";
import { getUserInfo } from "@/apis/user";

const InfoUser = ({ user }) => {
    const [userData, setUserData] = useState(user);
    useEffect(() => {
        const fetchDataUser = async () => {
            try {
                const res = await getUserInfo();
                setUserData(res);
            } catch (error) {
                console.log("log data", error);
            }
        };
        fetchDataUser();
    }, []);

    return (
        <div className="flex flex-col">
            <h5 className="font-bold mt-5">Thông tin người dùng</h5>
            {userData && (
                <div>
                    <div className="flex flex-col md:flex-row md:gap-5 mt-5">
                        <div className="flex flex-col w-full">
                            <div className="flex mb-3 items-center">
                                <p>Họ và tên *</p>
                            </div>
                            <input
                                value={userData?.name}
                                disabled
                                type="text"
                                placeholder="Họ và tên"
                                className={
                                    "py-3 px-5 rounded-sm border-[1.5px] border-solid text-[#ccc]"
                                }
                            />
                        </div>
                        <div className="flex flex-col w-full">
                            <div className="flex mb-3 mt-3 md:mt-0 items-center">
                                <p>Ngày sinh *</p>
                            </div>
                            <input
                                value={convertDateTimeString(userData?.profile?.birth_date)}
                                disabled
                                type="text"
                                className={
                                    "py-[11px] px-5 rounded-sm border-[1.5px] border-solid text-[#ccc]"
                                }
                            />
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row md:gap-5 md:mt-5">
                        <div className="flex flex-col w-full relative">
                            <div className="flex mb-3 mt-3 md:mt-0 items-center">
                                <p>Nơi sinh *</p>
                            </div>
                            <input
                                value={userData?.profile?.birth_place}
                                disabled
                                type="text"
                                placeholder="Nơi sinh"
                                className={
                                    "py-[11px] px-5 rounded-sm border-[1.5px] border-solid text-[#ccc]"
                                }
                            />
                        </div>
                        <div className="flex flex-col w-full relative">
                            <div className="flex mb-3 mt-3 md:mt-0 items-center">
                                <p className="label-input">Giới tính *</p>
                            </div>
                            <input
                                disabled
                                value={userData?.profile?.gender === 1 ? "Nữ" : "Nam"}
                                type="text"
                                placeholder="Giới tính"
                                className={
                                    "py-[11px] px-5 rounded-sm border-[1.5px] border-solid text-[#ccc]"
                                }
                            />
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row md:gap-5 md:mt-5">
                        <div className="flex flex-col w-full">
                            <div className="flex mb-3 mt-3 md:mt-0 items-center">
                                <p>Dân tộc *</p>
                            </div>
                            <input
                                value={userData?.profile?.ethnicity}
                                disabled
                                type="text"
                                placeholder="Dân tộc"
                                className={
                                    "py-3 px-5 rounded-sm border-[1.5px] border-solid text-[#ccc]"
                                }
                            />
                        </div>
                        <div className="flex flex-col w-full relative">
                            <div className="flex mb-3 mt-3 md:mt-0 items-center">
                                <p className="label-input">Quốc tịch *</p>
                            </div>
                            <input
                                value={userData?.profile?.nationality}
                                disabled
                                type="text"
                                placeholder="Quốc tịch"
                                className={
                                    "py-[11px] px-5 rounded-sm border-[1.5px] border-solid text-[#ccc]"
                                }
                            />
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row md:gap-5 md:mt-5">
                        <div className="flex flex-col w-full">
                            <div className="flex mb-3 mt-3 md:mt-0 items-center">
                                <p>CMND/CCCD *</p>
                            </div>
                            <input
                                value={userData?.citizenId}
                                type="text"
                                placeholder="CMND/CCCD"
                                disabled
                                className={
                                    "py-3 px-5 rounded-sm border-[1.5px] border-solid text-[#ccc]"
                                }
                            />
                        </div>
                        <div className="flex flex-col w-full">
                            <div className="flex mb-3 mt-3 md:mt-0 items-center">
                                <p className="label-input">Số điện thoại *</p>
                            </div>
                            <input
                                value={userData?.phone}
                                disabled
                                type="text"
                                placeholder="Số điện thoại"
                                className={
                                    "py-3 px-5 rounded-sm border-[1.5px] border-solid text-[#ccc]"
                                }
                            />
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row md:gap-5 md:mt-5">
                        <div className="flex flex-col w-full">
                            <div className="flex mb-3 mt-3 md:mt-0 items-center">
                                <p>Email *</p>
                            </div>
                            <input
                                value={userData?.email}
                                disabled
                                type="email"
                                placeholder="Email"
                                className={
                                    "py-3 px-5 rounded-sm border-[1.5px] border-solid text-[#ccc]"
                                }
                            />
                        </div>
                        <div className="flex flex-col w-full">
                            <div className="flex mb-3 mt-3 md:mt-0 items-center">
                                <p>Địa chỉ *</p>
                            </div>
                            <input
                                value={userData?.profile?.address}
                                disabled
                                type="text"
                                placeholder="Địa chỉ"
                                className={`py-3 px-5 rounded-sm border-[1.5px] border-solid text-[#ccc]`}
                            />
                        </div>
                    </div>
                    <div className="mt-3">
                        <div className="flex flex-col w-full">
                            <div className="flex mb-3 items-center">
                                <p>Mã sinh viên/học viên/nhân sự *</p>
                            </div>
                            <input
                                disabled
                                type="text"
                                placeholder="Mã sinh viên/học viên/nhân sự"
                                value={userData?.code}
                                className={
                                    "py-3 px-5 rounded-sm border-[1.5px] border-solid text-[#ccc]"
                                }
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default InfoUser;
