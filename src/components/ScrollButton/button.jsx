import { IconArrowUp } from "@tabler/icons-react";
import { useState, useEffect } from "react";

export const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    const scrollTopValue =
      document.documentElement.scrollTop || document.body.scrollTop;
    if (scrollTopValue > 1000) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6">
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="px-2 py-2 rounded-3xl bg-deepBlue text-white shadow-xl"
        >
          <IconArrowUp size={18} />
        </button>
      )}
    </div>
  );
};
