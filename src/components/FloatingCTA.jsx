import { FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";
import { UAParser } from "ua-parser-js";
import { TrackCTAClickRequest } from "../request/trackFloatingCTA/addInfoClickFloatingCTARequest";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getSingleContactCsIsDeleted } from "../request/contact/getSingleIsDeletedContactCs";

const Floatingcta = () => {
  const [contactData, setContactData] = useState(null);

  const [unreadMessages, setUnreadMessages] = useState(2);

  useEffect(() => {
    const fetchContactData = async () => {
      try {
        const response = await getSingleContactCsIsDeleted();
        setContactData(response?.data);
        console.log("data yang diterima", response?.data);
      } catch (error) {
        console.error("Error fetching contact data:", error);
      }
    };

    fetchContactData();
  }, []);

  const handleClick = async () => {
    try {
      const parser = new UAParser();
      const deviceType = parser.getDevice().type || "desktop";
      const userAgent = navigator.userAgent;
      const referrer = document.referrer;

      await TrackCTAClickRequest({
        deviceType,
        userAgent,
        referrer,
      });

      // Setelah diklik, hapus notifikasi (bisa disesuaikan dengan backend)
      setUnreadMessages(0);
    } catch (error) {
      console.error("Error tracking CTA click:", error);
    }
  };

  return (
    <div className="fixed bottom-4 xl:left-[78%] lg:left-[76%] md:left-[72%] left-[45%] z-10 p-2 flex justify-center items-center gap-4">
      <div className="flex items-center gap-2 cursor-pointer">
        <label className="bg-gray-300 text-gray-800 text-sm font-semibold px-3 py-1 rounded-md">
          Chat With Us
        </label>
        <div className="flex items-center justify-center" onClick={handleClick}>
          <Link
            to={contactData?.link_cta || "#"}
            target="_blank"
            rel="noopener noreferrer">
            <div className="relative">
              {/* Efek Bayangan */}
              <motion.div
                className="absolute inset-x-0 bottom-[-10px] bg-gray-900 rounded-b-3xl shadow-custom"
                style={{ height: "5px" }}
                animate={{ scaleX: [1, 1.5, 1], scaleY: [1, 0.8, 1] }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              {/* Tombol WhatsApp */}
              <motion.button
                className="bg-green-600 text-white text-base font-sans px-4 py-4 rounded-full shadow-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 relative"
                animate={{ y: [0, -15, 0] }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                }}>
                <FaWhatsapp className="text-white text-3xl" />
                {/* Notifikasi jika ada pesan baru */}
                {unreadMessages > 0 && (
                  <motion.span className="absolute top-0 right-0 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full animate-bounce">
                    {unreadMessages}
                  </motion.span>
                )}
              </motion.button>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Floatingcta;
