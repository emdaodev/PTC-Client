import React from "react";

const Nodata = () => {
  return (
    <div className="flex flex-col justify-center items-center">
      <img
        src="/images/nodata-img.png"
        alt="No data available"
        className="w-[150px] h-[150px] object-contain"
      />
      <h6 className="text-gray-400">Không có dữ liệu </h6>
    </div>
  );
};

export default Nodata;
