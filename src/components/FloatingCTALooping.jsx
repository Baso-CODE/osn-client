import { motion } from "framer-motion";
import { useState } from "react";
import { AiOutlineClose } from "react-icons/ai";
import { FaWhatsapp } from "react-icons/fa";

const FloatingCTALooping = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
    setIsClosing(false);
  };

  const closeModal = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsModalOpen(false);
    }, 500);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {/* Modal */}
      {isModalOpen && (
        <div
          className={`fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center transition-transform duration-500 ${
            isClosing ? "opacity-0 translate-y-10" : "opacity-100"
          }`}>
          <div className="bg-[#ffffff] w-96 rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold font-title text-gray-700">
                Pilih Customer Service
              </h3>
              <AiOutlineClose
                className="cursor-pointer text-gray-500 hover:text-gray-700 text-2xl"
                onClick={closeModal}
                aria-hidden="true"
              />
            </div>
            <ul className="mt-4 space-y-4">
              {/* CS List */}
              {[
                // {
                //   name: "Kak Dias",
                //   phone: "6285600422188",
                //   subtitle: "(CS Edumatrix Indonesia)",
                // },
                // {
                //   name: "Kak Nia",
                //   phone: "6281216365729",
                //   subtitle: "(CS Edumatrix Indonesia)",
                // },
                {
                  name: "Kak Nevita",
                  phone: "6285815095359",
                  subtitle: "(CS Edumatrix Indonesia)",
                },
                {
                  name: "Kak Putri",
                  phone: "6285724543040",
                  subtitle: "(CS Edumatrix Indonesia)",
                },
                {
                  name: "Kak Sari",
                  phone: "6285712217876",
                  subtitle: "(CS Edumatrix Indonesia)",
                },
                // {
                //   name: "Kak Iva",
                //   phone: "6282174144728",
                //   subtitle: "(CS Edumatrix Indonesia)",
                // },
                {
                  name: "Kak Asyah",
                  phone: "6281215523902",
                  subtitle: "(CS Edumatrix Indonesia)",
                },
              ].map((cs, index) => (
                <li key={index} className="flex items-center gap-4">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/WhatsApp_icon.png/598px-WhatsApp_icon.png?20200503174721"
                    alt="WhatsApp"
                    className="w-10 h-10"
                    loading="lazy"
                  />
                  <a
                    href={`https://api.whatsapp.com/send?phone=${cs.phone}&text=Halo%20${cs.name}%20https://app.edumatrix-indonesia.com,%20Saya%20ingin%20tanya%20program%20belajar%20yang%20ada%20di%20Edumatrix.%20Apa%20saja%20jenis%20program%20belajar%20dan%20pilihan%20paket%20sesinya?`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-gray-700 hover:text-green-600">
                    <span className="font-medium">{cs.name}</span> -{" "}
                    <span className="text-gray-500">{cs.phone}</span>
                    <br />
                    <span className="text-sm text-gray-400">{cs.subtitle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className="fixed bottom-4 xl:left-[78%] lg:left-[76%] md:left-[72%] left-[45%] z-10 p-2 flex justify-center items-center gap-4">
        <div className="flex items-center gap-2 cursor-pointer">
          <label className="bg-gray-300 text-gray-800 text-sm font-semibold px-3 py-1 rounded-md">
            Chat With Us
          </label>
          <div className="flex items-center justify-center" onClick={openModal}>
            <div>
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
                  <FaWhatsapp
                    className="text-white text-3xl"
                    aria-label="Hubungi Kami"
                  />
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FloatingCTALooping;
