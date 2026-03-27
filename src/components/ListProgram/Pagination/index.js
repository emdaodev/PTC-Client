// import PhenikaaButton from "@/components/Button/button";
import React from "react";

export const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const handlePageChange = (page) => {
    if (page >= 0 && page < totalPages) {
      onPageChange(page);
    }
  };

  if (totalPages <= 0) {
    return null;
  }

  const maxVisiblePages = 5;
  const pages = [];
  let startPage, endPage;

  if (totalPages <= maxVisiblePages) {
    startPage = 0;
    endPage = totalPages - 1;
  } else {
    if (currentPage <= Math.floor(maxVisiblePages / 2)) {
      startPage = 0;
      endPage = maxVisiblePages - 1;
    } else if (currentPage + Math.floor(maxVisiblePages / 2) >= totalPages) {
      startPage = totalPages - maxVisiblePages;
      endPage = totalPages - 1;
    } else {
      startPage = currentPage - Math.floor(maxVisiblePages / 2);
      endPage = currentPage + Math.floor(maxVisiblePages / 2);
    }
  }

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <div className="flex flex-row w-full justify-center items-center md:mt-[60px] my-[40px]">
      <div className="flex flex-wrap justify-center items-center gap-2.5">
        <div className="flex gap-2.5">
          {startPage > 0 && (
            <>
              <button
                className={`flex w-[30px] h-[30px] p-2.5 rounded justify-center items-center hover:bg-slate-200`}
                onClick={() => handlePageChange(0)}
              >
                <h6 className="text-center uppercase">1</h6>
              </button>
              {startPage > 1 && (
                <span className="flex w-[30px] h-[30px] p-2.5 rounded justify-center items-center text-center">
                  <h6 className="text-center uppercase">...</h6>
                </span>
              )}
            </>
          )}

          {pages.map((page) => (
            <button
              key={page}
              className={`flex w-[30px] h-[30px] p-2.5 rounded justify-center items-center ${
                currentPage === page
                  ? "bg-primary text-white"
                  : "hover:bg-slate-200"
              }`}
              onClick={() => handlePageChange(page)}
            >
              <h6 className="text-center uppercase">{page + 1}</h6>
            </button>
          ))}

          {endPage < totalPages - 1 && (
            <>
              {endPage < totalPages - 2 && (
                <span className="flex w-[30px] h-[30px] p-2.5 rounded justify-center items-center text-center">
                  <h6 className="text-center uppercase">...</h6>
                </span>
              )}
              <button
                className={`flex w-[30px] h-[30px] p-2.5 rounded justify-center items-center hover:bg-slate-200`}
                onClick={() => handlePageChange(totalPages - 1)}
              >
                <h6 className="text-center uppercase">{totalPages}</h6>
              </button>
            </>
          )}
        </div>
        <button
          className="flex p-1 px-2.5 bg-primary rounded justify-center items-center gap-2.5 cursor-pointer"
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages - 1}
        >
          <h6 className="text-white">Tiếp theo</h6>
        </button>
      </div>
    </div>
  );
};
