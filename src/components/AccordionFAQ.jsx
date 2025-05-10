/* eslint-disable react/prop-types */
// src/components/Accordion.js
import { useRef, useState } from "react";
// import { AccordionData } from "../pages/home/data/AccrodionFAQData";
import { useEffect } from "react";
import { getAllFAQIsDeleted } from "../request/faq/getAllIsDeletedFAQ";

const AccordionFAQ = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef(null);

  return (
    <div className="border-b border-gray-300">
      <button
        className="flex justify-between items-center w-full p-4 text-left focus:outline-none text-black"
        onClick={() => setIsOpen(!isOpen)}>
        <span className="text-lg font-medium text-gray-900 font-title">
          {title}
        </span>
        <span
          className={`ml-2 transform transition-transform duration-500 ${
            isOpen ? "rotate-90" : "rotate-0"
          }`}>
          <svg
            className="w-5 h-5 text-gray-800 "
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 5l7 7-7 7"></path>
          </svg>
        </span>
      </button>
      <div
        ref={contentRef}
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{
          maxHeight: isOpen ? `${contentRef.current.scrollHeight}px` : "0px",
        }}>
        <div className="p-4 font-medium text-gray-800 bg-white font-desc">
          {content}
        </div>
      </div>
    </div>
  );
};

const Accordion = () => {
  // const { faqs } = useData();

  const [faqsData, setFaqsData] = useState([]);
  useEffect(() => {
    const fetchFaqsData = async () => {
      try {
        const result = await getAllFAQIsDeleted();
        setFaqsData(result.data);
      } catch (error) {
        console.error("Error fetching FAQs data:", error);
      }
    };
    fetchFaqsData();
  });

  return (
    <>
      <div className="w-full bg-white px-2 pt-8">
        <div className="max-w-[1240px] min-h-screen md:min-h-[80vh] xl:min-h-screen flex flex-col items-center mx-auto">
          <div className=" mt-8">
            <h2 className="text-2xl md:text-3xl font-title lg:text-4xl font-bold mb-8 text-center text-[#133B79]">
              Frequently Ask Question
            </h2>

            <div className="bg-gray-50 rounded-lg shadow-lg w-full">
              {faqsData?.map((item, index) => (
                <AccordionFAQ
                  key={index}
                  title={item.pertanyaan}
                  content={item.jawaban}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mb-[-1px]">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
          <path
            fill="#04397d"
            fillOpacity="1"
            d="M0,96L34.3,112C68.6,128,137,160,206,149.3C274.3,139,343,85,411,106.7C480,128,549,224,617,229.3C685.7,235,754,149,823,138.7C891.4,128,960,192,1029,208C1097.1,224,1166,192,1234,181.3C1302.9,171,1371,181,1406,186.7L1440,192L1440,320L1405.7,320C1371.4,320,1303,320,1234,320C1165.7,320,1097,320,1029,320C960,320,891,320,823,320C754.3,320,686,320,617,320C548.6,320,480,320,411,320C342.9,320,274,320,206,320C137.1,320,69,320,34,320L0,320Z"></path>
        </svg>
      </div>
    </>
  );
};

export default Accordion;
