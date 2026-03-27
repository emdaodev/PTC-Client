import Banner from "@/components/Banner";
import Container from "@/components/Container";
import React from "react";

const Partner = () => {
    return (
        <div>
            <Banner
                image="/images/partner/partner-banner.png"
                className="h-[190px] md:h-[344px]"
                title={"Chúng tôi luôn đón nhận cơ hội tiềm năng"}
                description="Quan hệ đối tác"
            />
            <Container>
                <div className="my-[100px]">
                    <div className="flex flex-wrap gap-[52px] md:justify-start justify-center">
                        <div className="flex flex-col px-[32px] py-[40px] bg-gray-100 w-[325px] rounded-md">
                            <img
                                src={"/images/logo/logo1.png"}
                                className="object-cover"
                                alt="Section Image"
                            />
                        </div>
                        <div className="flex flex-col px-[32px] py-[40px] bg-gray-100 w-[325px] rounded-md">
                            <img
                                src={"/images/logo/logo1.png"}
                                className="object-cover"
                                alt="Section Image"
                            />
                        </div>
                        <div className="flex flex-col px-[32px] py-[40px] bg-gray-100 w-[325px] rounded-md">
                            <img
                                src={"/images/logo/logo1.png"}
                                className="object-cover"
                                alt="Section Image"
                            />
                        </div>
                        <div className="flex flex-col px-[32px] py-[40px] bg-gray-100 w-[325px] rounded-md">
                            <img
                                src={"/images/logo/logo1.png"}
                                className="object-cover"
                                alt="Section Image"
                            />
                        </div>
                        <div className="flex flex-col px-[32px] py-[40px] bg-gray-100 w-[325px] rounded-md">
                            <img
                                src={"/images/logo/logo1.png"}
                                className="object-cover"
                                alt="Section Image"
                            />
                        </div>
                        <div className="flex flex-col px-[32px] py-[40px] bg-gray-100 w-[325px] rounded-md">
                            <img
                                src={"/images/logo/logo1.png"}
                                className="object-cover"
                                alt="Section Image"
                            />
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    );
};

export default Partner;
