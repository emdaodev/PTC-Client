import Banner from "@/components/Banner";
import IntroductionBanner from "@/components/Introduction/IntroductionBanner/page";
import IntroductionLeader from "@/components/Introduction/IntroductionLeader/page";
import IntroductionTarget from "@/components/Introduction/IntroductionTarget/page";

const Introduction = () => {
  return (
    <div className="flex flex-col items-center">
      <Banner
        image={"/images/banner_contact.jpg"}
        title={"Chào mừng đến với"}
        description={"Trung tâm đào tạo tổng hợp Phenikaa"}
      />
      <IntroductionBanner />
      <IntroductionTarget />
      <IntroductionLeader />
    </div>
  );
};

export default Introduction;
