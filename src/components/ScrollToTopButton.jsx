import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  //fungsi untuk mengulir ke atas
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const toggleVisability = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisability);
    return () => {
      window.removeEventListener("scroll", toggleVisability);
    };
  }, []);

  return (
    <div>
      {isVisible && (
        <button
          type="button"
          aria-label="Bantuan Scrool"
          onClick={scrollToTop}
          className="fixed bottom-20 lg:bottom-20 xl:left-[10.5%] lg:left-[6.6%] md:left-[%] left-[3.5%] bg-[#04397d] text-white p-3 rounded-full shadow-lg hover:bg-blue-500 transition duration-300 ease-in-out z-50">
          <FiArrowUp size={24} aria-hidden="true" />
        </button>
      )}
    </div>
  );
};

export default ScrollToTopButton;
