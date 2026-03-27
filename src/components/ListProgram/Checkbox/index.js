import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

const CheckBox = ({ label, handleFilterChanged, type, value, checked }) => {
  return (
    <div className="flex items-center gap-2">
      <input
        id={`${label}`}
        type="checkbox"
        className="w-4 h-4 border-black border accent-orange text-white bg-white cursor-pointer"
        onChange={() => handleFilterChanged(type, value)}
        checked={checked}
      />
      <h6
        className={` ${checked ? "text-orange font-semibold" : "text-black"}`}
      >
        {label}
      </h6>
    </div>
  );
};

const CheckBoxGroup = ({
  title,
  labels,
  handleFilterChanged,
  type,
  filters,
  style,
}) => {
  return (
    <div className={`flex flex-col gap-y-4 ${style}`}>
      <h6 className="font-semibold text-black">{title}</h6>
      <div className="flex flex-col items-start justify-center gap-3">
        {labels.map(({ label, value }, idx) => (
          <CheckBox
            key={idx}
            label={label}
            value={value}
            type={type}
            handleFilterChanged={handleFilterChanged}
            checked={filters[type].includes(value)}
          />
        ))}
      </div>
    </div>
  );
};

export { CheckBox, CheckBoxGroup };
