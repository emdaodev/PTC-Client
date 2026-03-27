"use client";
import { useEffect, useState } from "react";
import Certificate_CME from "@/components/Certificate/Certificate-CME/page";
import Progress from "@/components/Progress/progress";
import UserInfo from "@/components/Certificate/UserInfor/page";
import useGetParams from "@/hooks/useGetParams";
import { tabStepMap } from "@/constants/step";
import Paying from "@/components/Certificate/Paying/page";
import Certificate_CNTT from "@/components/Certificate/Certificate-CNTT/page";
import Certificate_HSK from "@/components/Certificate/Certificate-HSK/page";
import Certificate_VSTEP from "@/components/Certificate/Cetificate-VSTEP/page";
import toast from "react-hot-toast";
import { getMyAccount } from "@/apis/account";
import Banner from "@/components/Banner";
import Container from "@/components/Container";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";

export default function Page() {
  const tabParam = useGetParams("tab");
  const typeParam = useGetParams("type");
  const [step, setStep] = useState(tabStepMap[tabParam]);
  const [activeTab, setActiveTab] = useState(tabStepMap[tabParam] || 0);
  const [info, setInfo] = useState(null);
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (tabParam) {
      setStep(tabStepMap[tabParam]);
    }
  }, [tabParam]);

  useEffect(() => {
    if (!user) {
      return router.push("/login");
    }

    if (user !== null) {
      const getAccount = async () => {
        try {
          const res = await getMyAccount();
          setInfo(res);
        } catch (error) {
          console.log(error);
        }
      };
      getAccount();
    }
  }, []);

  return (
    <>
      {user !== null && (
        <div>
          <Banner
            image="/images/certificate/banner.jpg"
            title="Trao trọn niềm tin gửi gắm tương lai"
            description="Đăng ký thi chứng chỉ"
          />
          <Container className={"justify-center"}>
            <div className="flex flex-col py-[100px] w-full">
              <div className="flex justify-center md:mb-6">
                <Progress currentStep={step} type={true} />
              </div>
              {typeParam === "cntt" && (
                <div>
                  <Certificate_CNTT
                    type={typeParam}
                    setActiveTab={setActiveTab}
                    activeTab={activeTab}
                    setStep={setStep}
                    user={info}
                  />
                </div>
              )}
              {typeParam === "hsk" && (
                <div>
                  <Certificate_HSK
                    type={typeParam}
                    setActiveTab={setActiveTab}
                    activeTab={activeTab}
                    setStep={setStep}
                    user={info}
                  />
                </div>
              )}

              {typeParam === "vstep" && (
                <div>
                  <Certificate_VSTEP
                    type={typeParam}
                    setActiveTab={setActiveTab}
                    activeTab={activeTab}
                    setStep={setStep}
                    user={info}
                  />
                </div>
              )}

              <>
                {step === 1 && (
                  <UserInfo
                    setActiveTab={setActiveTab}
                    activeTab={activeTab}
                    step={step}
                    setStep={setStep}
                    user={info}
                  />
                )}
              </>

              {step === 2 && typeParam === "cme" && (
                <Certificate_CME
                  setActiveTab={setActiveTab}
                  step={step}
                  setStep={setStep}
                  user={info}
                />
              )}
              {step === 3 && <Paying type={typeParam} step={step} />}
            </div>
          </Container>
        </div>
      )}
    </>
  );
}
