import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { UAParser } from "ua-parser-js";
import { getAllIsDeletedContactCsFooter } from "../request/contact/getAllIsDeletedContactCsFooter";
import { TrackCTAClickRequest } from "../request/trackFloatingCTA/addInfoClickFloatingCTARequest";

const FooterEduMatrix = () => {
  const [contactData, setContactData] = useState([]);
  useEffect(() => {
    const fetchContactData = async () => {
      try {
        const response = await getAllIsDeletedContactCsFooter();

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
      const ipAddress = await getIPAddress(); // Mendapatkan IP address menggunakan API eksternal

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
  const currentYear = new Date().getFullYear();
  return (
    <div className="bg-[#002b63]">
      <div className="  text-white md:p-10 p-4">
        <div className="flex justify-between items-center mb-8">
          <h2 className="sm:text-[36px] text-[30px] font-title font-bold">
            Edumatrix Indonesia
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-bold font-title mb-2">Office:</h3>
            <p className="mb-4 font-desc">
              Ruko Permai Monjali, Jalan Monjali No 3, Kutu Dukuh, Sinduadi,
              Mlati, Sleman, Yogyakarta 5524
            </p>
            <h3 className="text-lg font-bold font-title mb-4">
              Telepon Kantor:
            </h3>
            <ul className=" mb-2">
              {contactData.map((admin, index) => (
                <li key={index} className="font-desc">
                  <Link
                    to={admin.link_cta}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-underline decoration-inherit font-[500] "
                    onClick={handleClick}>
                    <span className="">{admin.nama_cs}:</span> {admin.nomor_hp}
                  </Link>
                </li>
              ))}
              {/* <li className=" font-desc">0821-7414-4728 (Kak Iva)</li>
              <li className=" font-desc">0812-1636-5729 (Kak Nia)</li> */}
            </ul>

            <ul>
              <li className=" font-desc">08.30 - 17.00 WIB Senin s.d Jumat</li>
              <li className=" font-desc">08.30 - 13.00 WIB Sabtu</li>
            </ul>

            <h3 className="text-lg font-title font-bold mt-4 flex flex-col">
              Member of:
              <img
                src="/images/negara/hilpi.webp"
                alt="Mitra terpercaya dalam les privat dan bimbingan belajar profesional untuk Olimpiade Sains Nasional (OSN) dan program pendidikan unggulan lainnya."
                className=" w-[40%] h-[40%] rounded-md"
                width="300"
                loading="lazy"
                height="177"
              />
            </h3>
          </div>
          <div className="flex flex-col items-center">
            <h3 className="text-lg font-title font-bold mb-4">
              Our Students are From
            </h3>
            <div className=" items-center">
              <img
                loading="lazy"
                src="/images/negara/negara.webp"
                alt="Layanan les privat berkualitas untuk siswa dari berbagai negara, mencakup program nasional dan internasional yang berfokus pada kesuksesan akademik."
                className="w-full h-full"
                width="600"
                height="180"
              />
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-xs font-title">
          &copy; {currentYear} - Edumatrix - ONLINE & OFFLINE - Les Privat
          Online Indonesia dan Les Privat Profesional Datang ke Rumah di
          Jabodetabek
        </p>
        <p className="text-center text-xs font-title">
          Pusat Les Privat Nasional & Internasional Jabodetabek (Jakarta, Bogor,
          Depok, Tangerang, Tangsel, Bekasi, Yogyakarta, Bandung, Makassar,
          Surabaya, Semarang, Bali, Medan, Palembang, Lampung, Batam, Pekanbaru,
          Pontianak, Serang, Cirebon, Malang, Manado, Balikpapan, Samarinda)
        </p>
      </div>
    </div>
  );
};

export default FooterEduMatrix;
