// Global imports
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";

// Local imports
import { updateUser } from "@/apis/user";
import { getUserInfo } from "@/apis/user";
import TextInput from "@/components/TextInput/input";
import toast from "react-hot-toast";
import { updatePassword } from "@/apis/account";
import PhenikaaButton from "@/components/Button/button";
import { IconArrowRight } from "@tabler/icons-react";
import TabSection from "@/components/TabSection/tabs";

const UserInfo = ({ user, activeTab, setActiveTab, className }) => {
  const [formPassword, setFormPassword] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    citizenId: "",
    code: "",
    id: "",
  });

  const [displayName, setDisplayName] = useState("");

  const fetchData = useCallback(async () => {
    try {
      const res = await getUserInfo();
      setFormData(res);
      setDisplayName(res.name);
    } catch (error) {
      console.log("Error fetching user info:", error);
    }
  });

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    e.preventDefault();
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdateUserInfo = async (e) => {
    e.preventDefault();
    const { role, id, ...filterUserInfo } = formData;
    try {
      const res = await updateUser(filterUserInfo);
      setFormData(res);
      setDisplayName(formData.name);
      toast.success("Cập nhật thông tin thành công");
    } catch (err) {
      console.log(err);
    }
  };

  const handleChangeInput = (e) => {
    setFormPassword((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        currentPassword: formPassword.current,
        newPassword: formPassword.new,
      };
      const res = await updatePassword(data);
      setFormPassword({ current: "", new: "", confirm: "" });
      toast.success("Cập nhật mật khẩu thành công");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="flex flex-col justify-between md:gap-[60px] gap-8 w-full">
      <div className="flex flex-col md:flex-row items-center gap-y-4 md:gap-0 ">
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

      <form onSubmit={handleUpdateUserInfo}>
        <div className="flex flex-col md:my-0 gap-8">
          <h5 className="font-bold">Thông tin người dùng</h5>
          <div className="md:grid grid-cols-2 flex flex-col gap-5">
            <TextInput
              text={"text-sm"}
              label={"Họ và tên"}
              style={"border-black border-opacity-50"}
              value={formData?.name}
              name={"name"}
              onChange={handleChange}
              icon={"/images/icons/profile/pencil.svg"}
            />
            <TextInput
              text={"text-sm"}
              label={"Email"}
              style={"border-black border-opacity-50"}
              name={"email"}
              value={formData?.email}
              onChange={handleChange}
              icon={"/images/icons/profile/pencil.svg"}
            />
            <TextInput
              text={"text-sm"}
              label={"CCCD/CMND"}
              style={"border-black border-opacity-50"}
              name={"citizenId"}
              value={formData?.citizenId}
              onChange={handleChange}
              icon={"/images/icons/profile/pencil.svg"}
            />
            <TextInput
              text={"text-sm"}
              label={"Số điện thoại"}
              style={"border-black border-opacity-50"}
              name={"phone"}
              value={formData?.phone}
              onChange={handleChange}
              icon={"/images/icons/profile/pencil.svg"}
            />
          </div>

          <TextInput
            text={"text-sm"}
            label={"Mã sinh viên / giảng viên"}
            name={"code"}
            // disabled={formData?.code && true}
            style={"border-black border-opacity-50"}
            onChange={handleChange}
            value={formData?.code}
          />

          <PhenikaaButton
            buttonType="submit"
            title="Lưu thay đổi"
            icon={IconArrowRight}
          />
        </div>
      </form>

      <form onSubmit={handleSubmit}>
        <div className="flex flex-col gap-8 w-full">
          <h5 className="font-bold">Cập nhật mật khẩu</h5>
          <div className="flex md:flex-row flex-col justify-between gap-5">
            <TextInput
              text={"text-sm"}
              type="password"
              label={"Mật khẩu cũ"}
              name="current"
              value={formPassword.current}
              onChange={handleChangeInput}
              style={"border-black border-opacity-50"}
            />
            <TextInput
              text={"text-sm"}
              type="password"
              name="new"
              value={formPassword.new}
              onChange={handleChangeInput}
              label={"Mật khẩu mới"}
              style={"border-black border-opacity-50"}
            />
            <TextInput
              text={"text-sm"}
              type="password"
              name="confirm"
              value={formPassword.confirm}
              label={"Nhập lại mật khẩu"}
              onChange={handleChangeInput}
              style={"border-black border-opacity-50"}
            />
          </div>
          <div className="gap-8">
            <PhenikaaButton
              buttonType="submit"
              title=" Xác nhận thay đổi mật khẩu"
              icon={IconArrowRight}
            />
          </div>
        </div>
      </form>
    </div>
  );
};

export default UserInfo;
