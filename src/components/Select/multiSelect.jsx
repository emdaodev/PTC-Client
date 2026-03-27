"use client";

import React, { useState, useRef, useEffect } from "react";

const MultiSelect = ({ options, label }) => {
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleOptionClick = (option) => {
    if (selectedOptions.includes(option)) {
      setSelectedOptions(selectedOptions.filter((item) => item !== option));
    } else {
      setSelectedOptions([...selectedOptions, option]);
    }
  };

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative w-full max-w-xs mx-auto" ref={dropdownRef}>
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <div
        className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo0 sm:text-sm cursor-pointer"
        onClick={toggleDropdown}
      >
        <div className="flex flex-wrap">
          {selectedOptions.map((option) => (
            <div
              key={option}
              className="bg-indigo-600 text-white rounded px-2 py-1 m-1 flex items-center"
            >
              {option}
              <span
                className="ml-2 cursor-pointer"
                onClick={() => handleOptionClick(option)}
              >
                x
              </span>
            </div>
          ))}
        </div>
        {selectedOptions.length === 0 && (
          <input
            type="text"
            className="border-none focus:ring-0 focus:outline-none flex-grow"
            readOnly
          />
        )}
      </div>
      {isOpen && (
        <ul className="absolute z-10 mt-1 w-full bg-white shadow-lg max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm">
          {options.map((option) => (
            <li
              key={option}
              className={`cursor-pointer select-none relative py-2 pl-3 pr-9 text-gray-900 hover:bg-indigo-600 hover:text-white ${
                selectedOptions.includes(option)
                  ? "bg-indigo-600 text-white"
                  : ""
              }`}
              onClick={() => handleOptionClick(option)}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MultiSelect;
