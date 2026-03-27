import TextInput from "./component/Input";
import Image from "next/image";
import SingleSelect from "@/components/Select/select";
import { useState } from "react";
import { updateUser } from "@/apis/user";
import toast from "react-hot-toast";
import { setUserData } from "@/utils/localStorage";
import PhenikaaButton from "@/components/Button/button";
import { IconArrowRight } from "@tabler/icons-react";
import TabSection from "@/components/TabSection/tabs";

const genders = [
  {
    id: 0,
    name: "Nam",
  },
  {
    id: 1,
    name: "Nữ",
  },
  {
    id: 2,
    name: "Khác",
  },
];

const UserProfile = ({ user, activeTab, setActiveTab, className }) => {
  const [gender, setGender] = useState(
    genders.find((item) => item.id === user?.profile?.gender)
  );
  const [errors, setErrors] = useState();
  const [profile, setProfile] = useState({
    birth_date: user?.profile?.birth_date.split("T")[0],
    birth_place: user?.profile?.birth_place,
    ethnicity: user?.profile?.ethnicity,
    address: user?.profile?.address,
    nationality: user?.profile?.nationality,
  });

  const handleChangeInput = (e) => {
    const { name, value } = e.target;
    setProfile((per) => ({ ...per, [name]: value }));
  };

  const updateProfile = async () => {
    try {
      const res = await updateUser({
        profile: {
          ...profile,
          ...(gender && { gender: gender.id }),
        },
      });
      setUserData(res);
      toast.success("Cập nhật thông tin hồ sơ thành công");
    } catch (error) {
      toast.error("Đã có lỗi xảy ra");
    }
  };

  return (
    <div className="w-full flex flex-col justify-between md:gap-[60px] gap-8">
      <div className="flex flex-col md:flex-row items-center gap-y-4 md:gap-0">
        <Image
          className="w-[200px] h-[200px] rounded-[32px] md:mr-8 mr-0"
          width={200}
          height={200}
          src="/images/avatar.jpg"
          alt="user-avatar"
        />
        <div className="flex flex-col w-full md:w-auto gap-3 items-center md:items-start">
          <h4>{user?.name}</h4>
          <div className="flex gap-2">
            <h6>ID Tài khoản:</h6>
            <h6 className="font-semibold">{user?.id}</h6>
          </div>

          <div className="flex items-center gap-2">
            <Image
              src="/images/icons/register/change-avatar.svg"
              width={14}
              height={14}
              className="w-[14px] h-[14px]"
              alt="logo"
            />
            <h6 className="underline ">Thay ảnh đại diện</h6>
          </div>
        </div>
      </div>

      <TabSection
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        className={className}
      />

      <div className="flex flex-col">
        <h5 className="font-bold">Thông tin hồ sơ</h5>
        <div className="my-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          <TextInput
            type="date"
            name="birth_date"
            label="Ngày sinh"
            value={profile.birth_date}
            onChange={handleChangeInput}
          />
          <TextInput
            label="Nơi sinh"
            name="birth_place"
            onChange={handleChangeInput}
            icon="/images/icons/profile/toggle.svg"
            value={profile.birth_place}
          />
          <TextInput
            label="Dân tộc"
            name="ethnicity"
            onChange={handleChangeInput}
            icon="/images/icons/profile/pencil.svg"
            value={profile.ethnicity}
          />

          <SingleSelect
            label="Giới tính"
            placeholder="Giới tính"
            setErrors={setErrors}
            error={errors}
            options={genders}
            setValue={setGender}
            value={gender}
          />

          <TextInput
            label="Địa chỉ liên hệ"
            name="address"
            onChange={handleChangeInput}
            icon="/images/icons/profile/pencil.svg"
            value={profile.address}
          />
          <TextInput
            label="Quốc tịch"
            name="nationality"
            onChange={handleChangeInput}
            icon="/images/icons/profile/toggle.svg"
            value={profile.nationality}
          />
        </div>

        <PhenikaaButton
          buttonType="submit"
          title="Lưu thay đổi"
          icon={IconArrowRight}
          onClick={() => updateProfile()}
        />
      </div>
    </div>
  );
};

export default UserProfile;
