const UserInfo = ({ user, isEmp }) => {
  return (
    <div className="flex flex-col gap-5 w-full">
      <div className="flex flex-col md:flex-row items-center w-full gap-5">
        <div className="flex flex-col w-full">
          <div className="flex mb-3 items-center">
            <h6 className={`mr-3`}>Họ và tên</h6>
          </div>
          <input
            type="text"
            placeholder="Họ và tên"
            disabled
            value={user?.name}
            className="py-3 px-5 rounded-sm border-[1.5px]  border-solid text-[#ccc]"
          />
        </div>

        <div className="flex flex-col w-full">
          <div className="flex mb-3 items-center">
            <h6 className={`mr-3`}>Email</h6>
          </div>
          <input
            type="email"
            placeholder="Email"
            value={user?.email}
            disabled={true}
            className="py-3 px-5 rounded-sm border-[1.5px]  border-solid text-[#ccc]"
          />
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center w-full gap-5">
        <div className="flex flex-col w-full">
          <div className="flex mb-3 items-center">
            <h6 className={`mr-3`}>Số điện thoại</h6>
          </div>
          <input
            type="text"
            placeholder="Số điện thoại người dùng"
            value={user?.phone}
            disabled={true}
            className="py-3 px-5 rounded-sm border-[1.5px]  border-solid text-[#ccc]"
          />
        </div>

        <div className="flex flex-col w-full">
          <div className="flex mb-3 items-center">
            <h6 className={`mr-3`}>CCCD/CMND</h6>
          </div>
          <input
            type="text"
            placeholder="CCCD/CMND"
            value={user?.citizenId}
            disabled={true}
            className="py-3 px-5 rounded-sm border-[1.5px]  border-solid text-[#ccc]"
          />
        </div>
        {isEmp && (
          <div className="flex flex-col w-full">
            <div className="flex mb-3 items-center">
              <h6 className={`mr-3`}>Mã sinh viên / giảng viên</h6>
            </div>
            <input
              type="text"
              placeholder="Mã sinh viên/giảng viên "
              value={user?.code}
              disabled={true}
              className="py-3 px-5 rounded-sm border-[1.5px]  border-solid text-[#ccc]"
            />
          </div>
        )}
      </div>
      <div className="flex flex-col">
        <h6 className="text-red-600 text-[18px]">
          Lưu ý *: Nếu như thông tin chưa chính xác, vui lòng truy cập vào
          <a
            className="text-[18px] font-roboto hover:underline cursor-pointer hover:font-bold mx-1"
            href="/profile?tab=profile"
          >
            Thông tin cá nhân
          </a>
          để cập nhật lại.
        </h6>
      </div>
    </div>
  );
};

export default UserInfo;
