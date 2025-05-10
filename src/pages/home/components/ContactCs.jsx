import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { UAParser } from "ua-parser-js";
import { getAllContactCsIsDeleted } from "../../../request/contact/getAllIsDeletedContactCs";
import { TrackCTAClickRequest } from "../../../request/trackFloatingCTA/addInfoClickFloatingCTARequest";

const ContactCs = () => {
  // const { contactCs } = useData();
  const [contactCsData, setContactCsData] = useState([]);

  useEffect(() => {
    const fetchContactCs = async () => {
      try {
        const contactCsResult = await getAllContactCsIsDeleted();
        setContactCsData(contactCsResult.data);
      } catch (error) {
        console.error("Error fetching contact CS data:", error);
      }
    };
    fetchContactCs();
  },[]);

  const handleClick = async () => {
    try {
      // Mendapatkan device type menggunakan UAParser.js
      const parser = new UAParser();
      const deviceType = parser.getDevice().type || "desktop";
      const userAgent = navigator.userAgent;
      const referrer = document.referrer;
      const ipAddress = await getIPAddress();

      // Memanggil fungsi untuk melacak klik
      await TrackCTAClickRequest({
        deviceType,
        userAgent,
        referrer,
        ipAddress,
      });
    } catch (error) {
      console.error("Error tracking CTA click:", error);
    }
  };

  // Fungsi untuk mendapatkan IP Address menggunakan API eksternal
  const getIPAddress = async () => {
    try {
      const response = await fetch("https://api.ipify.org?format=json");
      const data = await response.json();
      return data.ip;
    } catch (error) {
      console.error("Error fetching IP Address:", error);
      return "unknown";
    }
  };
  return (
    <div className="flex justify-center bg-[#04397D] text-white ">
      <div className="flex flex-col lg:flex-row items-center justify-between max-w-[1240px] w-full p-2 my-10">
        <div className="lg:w-1/2  mt-9">
          <h2 className="lg:text-[40px] text-[28px] sm:text-[35px] font-bold font-title mb-4 leading-10">
            Kini Saatnya Menjadi Juara Bersama Edumatrix
          </h2>
          <p className="text-[16px] my-6 font-desc font-bold">
            Ribuan siswa telah bergabung dan mendapatkan pendampingan belajar
            terbaik dari Edumatrix. Klik Daftar untuk mengisi Form Registrasi
            Siswa atau konsultasikan kebutuhan Anda, segera hubungi:
          </p>
          <div className="space-y-4">
            {contactCsData?.map((contact, index) => (
              <div key={index}>
                <Link
                  to={contact.link_cta}
                  onClick={handleClick}
                  target="_blank"
                  rel="noopener noreferrer">
                  <div className="bg-[#F68507] text-white py-3 font-desc font-bold md:text-[32px] text-[20px] px-2 rounded-md text-center">
                    {contact.nomor_hp} ({contact.nama_cs})
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:w-1/2 md:mt-0 mt-5 flex justify-center relative">
          <img
            loading="lazy"
            src={"/images/background-contactCs.webp"}
            alt="Student with Trophy"
            className="rounded-md xl:w-[388px] h-auto object-cover"
            width="776"
            height="1146"
          />
          <div className="absolute bottom-0 left-0 right-0 h-[100px] bg-gradient-to-t from-[#04397D] to-transparent rounded-b-md"></div>
        </div>
      </div>
    </div>
  );
};

export default ContactCs;
