import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { UAParser } from "ua-parser-js";
import { getAllContactCsIsDeleted } from "../../../request/contact/getAllIsDeletedContactCs";
import { TrackCTAClickRequest } from "../../../request/trackFloatingCTA/addInfoClickFloatingCTARequest";

const ContactCs = () => {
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
  }, []);

  const handleClick = async () => {
    try {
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
      <div className="flex flex-col lg:flex-row items-center justify-between max-w-[1240px] w-full p-4 my-10 lg:my-0">
        <div className="lg:w-1/2 w-full mt-5 md:mt-0 flex justify-center relative order-first lg:order-none">
          <img
            loading="lazy"
            src={"/images/background-contactCs.webp"}
            alt="Student with Trophy"
            className="rounded-md xl:w-[388px] w-full max-w-sm h-auto object-cover"
            width="776"
            height="1146"
          />
          <div className="absolute bottom-0 left-0 right-0 h-[100px] bg-gradient-to-t from-[#04397D] to-transparent rounded-b-md"></div>
        </div>

        <div className="lg:w-1/2 w-full mt-9 lg:mt-0 text-center lg:text-left order-last lg:order-none">
          <h2 className="lg:text-[40px] text-[28px] sm:text-[35px] font-bold font-title mb-4 leading-tight">
            Kini Saatnya Menjadi Juara Bersama Edumatrix
          </h2>
          <p className="text-[16px] my-6 font-desc font-bold max-w-lg mx-auto lg:mx-0">
            Ribuan siswa telah bergabung dan mendapatkan pendampingan belajar
            terbaik dari Edumatrix. Klik Daftar untuk mengisi Form Registrasi
            Siswa atau konsultasikan kebutuhan Anda, segera hubungi:
          </p>
          <div className="space-y-4 max-w-md mx-auto lg:mx-0">
            {contactCsData?.map((contact, index) => (
              <div key={index}>
                <Link
                  to={contact.link_cta}
                  onClick={handleClick}
                  target="_blank"
                  rel="noopener noreferrer">
                  <div className="bg-[#F68507] text-white py-3 font-desc font-bold md:text-[32px] text-[20px] px-2 rounded-md text-center hover:bg-orange-600 transition-colors duration-200">
                    {contact.nomor_hp} ({contact.nama_cs})
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactCs;
