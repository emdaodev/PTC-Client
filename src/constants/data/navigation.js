import { IconChevronDown } from "@tabler/icons-react";

export const navigations = (centers = []) => [
  {
    title: "Giới thiệu",
    path: "/introduction",
    target: false,
    link: true,
  },

  {
    title: "Khoá đào tạo",
    icon: IconChevronDown,
    path: "#",
    link: false,
    target: false,
    submenu: [
      ...centers,
      {
        title: "Trung tâm Đào tạo Thiết kế Vi mạch bán dẫn",
        path: "https://semiconductor.phenikaa-uni.edu.vn/khoa-hoc/",
        target: true,
      },
    ],
  },

  {
    title: "Thi cấp chứng chỉ",
    icon: IconChevronDown,
    link: true,
    path: "https://google.com/",
    target: true,
    isCheck: true,
    submenu: [
      {
        title: "HSK",
        path: "/certificate?tab=register&type=hsk",
      },
      {
        title: "VSTEP",
        path: "/certificate?tab=register&type=vstep",
      },
      {
        title: "CNTT",
        path: "/certificate?tab=register&type=cntt",
      },
      {
        title: "CME",
        path: "/certificate?tab=register&type=cme",
      },
    ],
  },
  {
    title: "Đối tác",
    path: "/partner",
    target: false,
    link: true,
  },
  {
    title: "Tin tức",
    path: "/news",
    target: false,
    link: true,
  },
  {
    title: "Tra cứu",
    icon: IconChevronDown,
    target: false,
    link: false,
    path: "#",
    submenu: [
      {
        title: "HSK",
        path: "https://google.com/",
        target: true,
      },
      {
        title: "VSTEP",
        path: "https://google.com/",
        target: true,
      },
      {
        title: "CNTT",
        path: "https://google.com/",
        target: true,
      },
      {
        title: "CME",
        path: "https://google.com/",
        target: true,
      },
    ],
  },
  {
    title: "Tuyển dụng",
    path: "/lecturer",
    target: true,
    path: "https://google.com/",
    link: true,
  },
  {
    title: "Văn bản & Biểu mẫu",
    path: "/documents",
    target: false,
    link: true,
  },
];
