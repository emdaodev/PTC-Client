"use client";
import React, { useEffect, useState } from "react";
import Banner from "@/components/Banner";
import Container from "@/components/Container";
import { IconDownload, IconX, IconFile } from "@tabler/icons-react";
import { Pagination } from "@/components/ListProgram/Pagination";
import Image from "next/image";

// Fake data for demonstration
const fakeFiles = Array.from({ length: 90 }, (_, index) => ({
  id: index + 1,
  name: `Document ${
    index + 1
  } - This is a very long document name for testing purposes to see how the layout handles overflow or wrapping issues`,
  type: "document",
  path: `http://example.com/document${index + 1}.pdf`,
}));

const Document = () => {
  const [files, setFiles] = useState(fakeFiles);
  const [page, setPage] = useState(0);
  const [limit] = useState(10);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const totalPages = Math.ceil(files.length / limit);
  const currentFiles = files.slice(page * limit, (page + 1) * limit);

  useEffect(() => {
    const fetchDataFile = () => {
      try {
        const filteredFiles = fakeFiles.filter(
          (file) => file.type === "document"
        );
        setFiles(filteredFiles);
      } catch (error) {
        console.log("Error fetching files", error);
      }
    };

    fetchDataFile();
  }, [page, limit]);

  const handleFileClick = (file) => {
    setSelectedFile(file);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedFile(null);
    setIsCopied(false);
  };

  const handleOverlayClick = (event) => {
    if (event.target === event.currentTarget) {
      closeModal();
    }
  };

  const handleCopyLink = () => {
    if (selectedFile && selectedFile.path) {
      navigator.clipboard
        .writeText(selectedFile.path)
        .then(() => {
          setIsCopied(true);
          setTimeout(() => setIsCopied(false), 2000);
        })
        .catch((err) => {
          console.error("Failed to copy link: ", err);
        });
    }
  };

  const downloadFile = async () => {
    const response = await fetch(selectedFile.path);
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = selectedFile.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);
  };

  return (
    <>
      <Banner
        image="/images/banner-profile.png"
        className="h-[190px] md:h-[344px]"
        title={"Chúng tôi luôn đón nhận cơ hội tiềm năng"}
        description={"Văn bản & Biểu mẫu"}
      />
      <Container>
        <div className="flex flex-col w-full my-[100px]">
          <div className="flex flex-col items-end md:ml-0 ml-5">
            <div className="flex items-center relative w-[240px]">
              <input
                placeholder="Tìm kiếm chương trình"
                className="w-full h-[51px] px-5 pr-9 py-4 bg-white rounded border border-black/30 focus:ring-1 ring-black"
              />
              <Image
                className="absolute right-4 w-[20px] h-[20px]"
                src="/images/icons/search.svg"
                width={20}
                height={20}
                alt="search"
              />
            </div>
          </div>

          <div className="grid grid-cols-6 gap-10">
            {currentFiles.map((file) => (
              <div
                key={file.id}
                onClick={() => handleFileClick(file)}
                className="w-full h-[240px] flex flex-col px-8 py-5 justify-center items-center text-center gap-[16px] hover:bg-gray-100 duration-200 cursor-pointer"
              >
                <Image
                  src="/images/icons/document/file.svg"
                  className="w-[69.333px] h-[89.143px] object-cover"
                  width={69.333}
                  height={89.143}
                  alt="file"
                />
                <h6 className="line-clamp-1">{file.name}</h6>
                <h6 className="text-gray-400">{file.type}</h6>
                <IconDownload stroke={2} />
              </div>
            ))}
          </div>

          <div className="w-full flex justify-center items-center">
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </div>
        </div>
      </Container>

      {isModalOpen && selectedFile && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 p-5 md:p-0 flex justify-center items-center"
          onClick={handleOverlayClick}
        >
          <div
            className="bg-white p-[60px]  flex flex-row justify-center rounded-lg shadow-lg w-[769px]  gap-[32px] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <IconX stroke={2} />
            </button>

            <div className="flex flex-row justify-between items-start w-full">
              <div className="flex md:flex-row flex-col items-start gap-[32px]">
                <div className="w-[183px] h-[217px] bg-gray-100 rounded-md mx-auto md:mx-0">
                  <IconFile stroke={1} className="w-[183px] h-[217px]" />
                </div>

                <div className="flex flex-col gap-[40px]">
                  <div>
                    <h4 className=" font-semibold line-clamp-2">
                      {selectedFile.name}
                    </h4>
                    <p className="text-gray-500">{selectedFile.type}</p>
                  </div>
                  <div className="flex-wrap flex gap-4 relative">
                    {isCopied && (
                      <p className="absolute top-[-30px] left-0 text-green-500">
                        Link đã được sao chép!
                      </p>
                    )}
                    <button
                      onClick={downloadFile}
                      className="bg-orange text-white px-6 py-2 rounded-lg hover:bg-orange-600"
                    >
                      Tải docx
                    </button>
                    <button
                      className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-200"
                      onClick={handleCopyLink}
                    >
                      Sao chép link
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Document;
