import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { navigations } from "@/constants/data/navigation";
import { useAuth } from "@/hooks/useAuth";
import Menu from "../UserMenu/menu";
import { useRouter } from "next/navigation";
import { IconChevronDown, IconMenuDeep, IconX } from "@tabler/icons-react";
import TopBar from "./topbar";
import Image from "next/image";
import Container from "../Container";
import { getCenters } from "@/apis/center";
import PhenikaaButton from "../Button/button";

export default function Header() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [toggle, setToggle] = useState(false);
  const [centers, setCenters] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);

  useEffect(() => {
    if (toggle) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }

    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [toggle]);

  const handleLogin = () => {
    router.push("/login");
    setToggle(false);
  };
  const handleSubmenuToggle = (index) => {
    setOpenSubmenu(openSubmenu === index ? null : index);
  };

  const handleLogout = () => {
    logout();
    setToggle(false);
  };

  const handleToggle = () => {
    setToggle(!toggle);
  };

  const getAllCenters = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getCenters();
      setCenters(res);
    } catch (error) {
      console.log("Get Center API error: ", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getAllCenters();
  }, [getAllCenters]);

  const ItemLink = () => {
    return (
      <div className="flex">
        {navigations(
          centers?.results?.map((center, _) => ({
            title: center.name,
            path: `/program?center=${center.id}`,
          }))
        ).map((item, index) => (
          <div key={index} className="relative group">
            <Link href={`${item.path}`} target={item.target ? "_blank" : ""}>
              <div className="flex justify-between items-center gap-2 py-2 px-4 cursor-pointer transition duration-300 ease-in-out hover:bg-gray-100 hover:text-blue-500">
                <h6 className="text-nowrap">{item.title}</h6>
                {item.icon && <item.icon size={16} stroke={2} />}
              </div>
            </Link>

            {item.submenu && (
              <div className="absolute left-0 top-full w-[280px] invisible group-hover:visible">
                <div className="bg-white border border-gray-200 shadow-lg mt-4">
                  {item.submenu.map((subItem, subIdx) => (
                    <Link
                      key={subIdx}
                      href={item.isCheck && !user ? "/login" : subItem.path}
                      target={subItem.target && "_blank"}
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-blue-500"
                    >
                      {subItem.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="md:flex flex-col w-full">
      <div className="flex justify-center md:bg-primary bg-white text-white w-full">
        <TopBar />
      </div>

      {/* Phần 2 */}
      <Container>
        <div className="justify-between items-center w-full my-4 md:my-6 flex">
          <Link href="/">
            <img
              src="/images/logo/phenikaa-uni-default.png"
              className="w-auto h-[35px] md:h-[50px]"
              alt="logo Phenikaa Training Center"
            />
          </Link>

          <div className="hidden md:flex justify-center items-center z-50">
            <ItemLink />

            {user ? (
              <Menu logout={handleLogout} />
            ) : (
              <button
                className="py-2 px-4 bg-primary text-white rounded flex items-center gap-2 whitespace-nowrap"
                onClick={handleLogin}
              >
                Đăng nhập
              </button>
            )}
          </div>

          <div className="flex items-center gap-8 md:hidden">
            <IconMenuDeep size={26} stroke={2} onClick={handleToggle} />
          </div>
        </div>
      </Container>

      {/* menu-mobile */}

      <Container>
        <div
          className={`fixed inset-0 z-50 flex flex-col bg-white transition-transform transform ${
            toggle ? "translate-x-0" : "translate-x-full"
          } h-screen md:hidden overflow-y-auto custom-scrollbar`}
        >
          <div>
            {user ? (
              <div className="flex justify-between p-5">
                <div className="flex items-center">
                  <Image
                    className="w-[60px] h-[60px] rounded-full"
                    width={60}
                    height={60}
                    src="/images/avatar.jpg"
                    alt="user-avatar"
                  />
                  <div className="ml-5">
                    <h4>{user?.name}</h4>
                    <span>{user?.email}</span>
                  </div>
                </div>
                <IconX size={28} stroke={2} onClick={handleToggle} />
              </div>
            ) : (
              <div className="flex justify-between p-5">
                <PhenikaaButton title="Đăng nhập" onClick={handleLogin} />
                <IconX size={28} stroke={2} onClick={handleToggle} />
              </div>
            )}

            <nav className="flex flex-col">
              {navigations(
                centers?.results?.map((center, _) => ({
                  title: center.name,
                  path: `/program?center=${center.id}`,
                }))
              ).map((item, index) => (
                <div key={index} className="relative">
                  <div
                    onClick={() => item.submenu && handleSubmenuToggle(index)}
                    className="flex justify-between items-center gap-2 p-5 cursor-pointer transition duration-200 ease-in-out hover:bg-gray-100 hover:text-blue-500"
                  >
                    <Link
                      href={`${item.path}`}
                      onClick={() => setToggle(false)}
                    >
                      <h6 className="whitespace-nowrap">{item.title}</h6>
                    </Link>
                    {item.submenu && <IconChevronDown size={16} stroke={2} />}
                  </div>
                  {item.submenu && (
                    <div
                      className={`w-full bg-white transition-[max-height] duration-200 ease-in-out overflow-hidden ${
                        openSubmenu === index ? "max-h-screen" : "max-h-0"
                      }`}
                    >
                      {item.submenu.map((subItem, subIdx) => (
                        <Link
                          key={subIdx}
                          href={subItem.path}
                          onClick={() => {
                            setToggle(false);
                          }}
                          className="block px-4 py-5 text-gray-700 hover:bg-gray-100 hover:text-blue-500"
                        >
                          {subItem.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                href="/contact"
                onClick={() => setToggle(false)}
                className="whitespace-nowrap py-4 px-5"
              >
                <h6>Liên hệ</h6>
              </Link>

              {user ? (
                <>
                  <div className="border border-gray-100"></div>
                  <Link
                    href="/profile?tab=info"
                    onClick={() => setToggle(false)}
                    className="whitespace-nowrap py-4 px-5"
                  >
                    <h6>Thông tin người dùng</h6>
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="whitespace-nowrap py-4 px-5"
                  >
                    <h6 className="text-left">Đăng xuất</h6>
                  </button>
                </>
              ) : null}
            </nav>
          </div>
        </div>
      </Container>
    </div>
  );
}
