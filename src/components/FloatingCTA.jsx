import { FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";

import { UAParser } from "ua-parser-js";
import { TrackCTAClickRequest } from "../request/trackFloatingCTA/addInfoClickFloatingCTARequest";
import { Link } from "react-router-dom";

import { useEffect, useState } from "react";
import { getSingleContactCsIsDeleted } from "../request/contact/getSingleIsDeletedContactCs";

const Floatingcta = () => {
  const [contactData, setContactData] = useState(null);

  useEffect(() => {
    const fetchContactData = async () => {
      try {
        const response = await getSingleContactCsIsDeleted();

        setContactData(response?.data);
      } catch (error) {
        console.error("Error during fetching contact data:", error);
      }
    };

    fetchContactData();
  }, []);
  const handleClick = async () => {
    try {
      // Mendapatkan device type menggunakan UAParser.js
      const parser = new UAParser();
      const deviceType = parser.getDevice().type || "desktop"; // Default ke desktop jika tidak terdeteksi
      const userAgent = navigator.userAgent; // Mendapatkan user agent dari browser
      const referrer = document.referrer; // Mendapatkan URL referrer

      // Memanggil fungsi untuk melacak klik
      await TrackCTAClickRequest({
        deviceType,
        userAgent,
        referrer,
        // ipAddress,
      });
    } catch (error) {
      console.error("Error tracking CTA click:", error);
    }
  };

  // Fungsi untuk mendapatkan IP Address menggunakan API eksternal
  // const getIPAddress = async () => {
  //   try {
  //     const response = await fetch("https://api.ipify.org?format=json");
  //     const data = await response.json();
  //     return data.ip;
  //   } catch (error) {
  //     console.error("Error fetching IP Address:", error);
  //     return "unknown";
  //   }
  // };

  return (
    <div className="fixed bottom-4 xl:left-[78%] lg:left-[76%] md:left-[72%] left-[45%] z-10 p-2 flex justify-center items-center gap-4">
      <div className="flex items-center gap-2 cursor-pointer">
        <label className="bg-gray-300 text-gray-800 text-sm font-semibold px-3 py-1 rounded-md">
          Chat With Us
        </label>
        <div className="flex items-center justify-center" onClick={handleClick}>
          <Link
            to={contactData?.link_cta || "#"} // Gunakan nilai default jika null
            target="_blank"
            rel="noopener noreferrer">
            <div className="relative">
              {/* Shadow effect */}
              <motion.div
                className="absolute inset-x-0 bottom-[-10px] bg-gray-900 rounded-b-3xl shadow-custom"
                style={{ height: "5px" }}
                animate={{
                  scaleX: [1, 1.5, 1],
                  scaleY: [1, 0.8, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              {/* Button */}
              <motion.button
                className="bg-green-600 text-white text-base font-sans px-4 py-4 rounded-full shadow-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 relative"
                animate={{
                  y: [0, -15, 0],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                }}
                whileHover={{ scale: 1.1 }} // Efek hover tambahan
              >
                <FaWhatsapp className="text-white text-3xl" />
              </motion.button>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Floatingcta;
