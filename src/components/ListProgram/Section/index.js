"use clients";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { formatDate } from "@/utils/config/convert-data";
import { useAuth } from "@/hooks/useAuth";
import PhenikaaButton from "@/components/Button/button";
import { IconArrowRight, IconChevronRight } from "@tabler/icons-react";

const Courses = ({
    bgImage,
    btnText,
    title,
    time_start,
    time_apply,
    time_end,
    description,
    programId,
    categoryId,
}) => {
    const { user } = useAuth();
    const router = useRouter();

    const handleRegister = () => {
        if (user) {
            router.push(`/registration?course=${programId}&category=${categoryId}&tab=register`);
        } else {
            router.push("/login");
        }
    };

    const handleLearnMore = (programId) => {
        router.push(`/program/${programId}`);
    };

    return (
        <div className="flex md:flex-row flex-col border shadow-md">
            <div>
                <Image
                    priority
                    src={bgImage ? bgImage : "/images/program-detail/default.png"}
                    className="md:w-[390px] w-full md:h-[280px] h-[260px] object-cover"
                    width={390}
                    height={280}
                    alt="Section Image"
                    quality={100}
                />
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center md:px-10 px-5 md:py-0 py-7 w-full h-full">
                <div className="flex flex-col justify-center items-start gap-6 mb-10 md:mb-0 md:mr-14 w-full">
                    <button
                        className="flex h-[27px] bg-white px-3 py-1 rounded border border-black/opacity-25 justify-center items-center">
                        <h6 className="font-semibold">{btnText}</h6>
                    </button>
                    <div className="flex flex-col justify-center items-start">
                        <h4 className="text-orange">{title}</h4>
                        <p className="">
                            Hạn đăng ký: {formatDate(time_apply)} | Khóa học:
                            {formatDate(time_start)} - {formatDate(time_end)}
                        </p>
                    </div>
                    <p
                        className="multiline w-full  overflow-hidden text-ellipsis display-box"
                        style={{
                            display: "-webkit-box",
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: "vertical",
                        }}>
                        {description}
                    </p>
                </div>

                <div className="flex flex-row md:flex-col gap-5 w-full md:w-[220px]">
                    <PhenikaaButton
                        onClick={handleRegister}
                        title="Đăng ký"
                        type="primary"
                        icon={IconArrowRight}
                    />
                    <PhenikaaButton
                        onClick={() => handleLearnMore(programId)}
                        title="Xem thêm"
                        type="secondary"
                        icon={IconChevronRight}
                    />
                </div>
            </div>
        </div>
    );
};

export { Courses };
