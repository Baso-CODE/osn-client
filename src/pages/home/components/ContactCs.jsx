import { useEffect, useState } from "react";
import { getAllContactCsIsDeleted } from "../../../request/contact/getAllIsDeletedContactCs";
import { TrackCTAClickRequest } from "../../../request/trackFloatingCTA/addInfoClickFloatingCTARequest";

const WA_FALLBACK =
  "https://api.whatsapp.com/send?phone=6282174144728&text=Halo%20saya%20ingin%20tanya%20program%20les%20privat%20OSN%20Edumatrix";

const ContactCs = () => {
  const [contactCsData, setContactCsData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchContactCs = async () => {
      try {
        const contactCsResult = await getAllContactCsIsDeleted();
        setContactCsData(contactCsResult.data);
      } catch (error) {
        console.error("Error fetching contact CS data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchContactCs();
  }, []);

  if (isLoading) {
    return (
      <div className="flex justify-center bg-[#04397D] text-white">
        <div className="flex flex-col lg:flex-row items-center justify-between max-w-[1240px] w-full p-4 my-10 lg:my-0">
          <div className="lg:w-1/2 w-full h-64 bg-white/10 rounded-md animate-pulse" />
          <div className="lg:w-1/2 w-full mt-9 lg:mt-0 space-y-4">
            <div className="h-10 bg-white/10 rounded animate-pulse w-3/4" />
            <div className="h-4 bg-white/10 rounded animate-pulse" />
            <div className="h-4 bg-white/10 rounded animate-pulse w-5/6" />
            <div className="h-14 bg-white/10 rounded animate-pulse mt-4" />
          </div>
        </div>
      </div>
    );
  }

  const handleClick = async (contact) => {
    try {
      const { UAParser } = await import("ua-parser-js");
      const parser = new UAParser();
      const deviceType = parser.getDevice().type || "desktop";

      await TrackCTAClickRequest({
        deviceType,
        userAgent: navigator.userAgent,
        referrer: document.referrer,
        ipAddress: "unknown",
        contactName: contact?.nama_cs,
      });
    } catch (error) {
      console.error("Error tracking CTA click:", error);
    }
  };

  return (
    <div className="flex justify-center bg-[#04397D] text-white">
      <div className="flex flex-col lg:flex-row items-center justify-between max-w-[1240px] w-full p-4 my-10 lg:my-0">
        <div className="lg:w-1/2 w-full mt-5 md:mt-0 flex justify-center relative order-first lg:order-none">
          <img
            loading="lazy"
            src="/images/background-contactCs.webp"
            alt="Student with Trophy"
            className="rounded-md xl:w-[388px] w-full max-w-sm h-auto object-cover"
            width="776"
            height="1146"
          />
          <div className="absolute bottom-0 left-0 right-0 h-[100px] bg-gradient-to-t from-[#04397D] to-transparent rounded-b-md" />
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

          {/* Diperbaiki dengan flex flex-col dan gap-3 agar tombol memiliki jarak */}
          <div className="flex flex-col gap-3 max-w-md mx-auto lg:mx-0">
            {contactCsData?.length > 0 ? (
              contactCsData.map((contact) => (
                <a
                  key={contact.id}
                  href={contact.link_cta || WA_FALLBACK}
                  onClick={() => handleClick(contact)}
                  target="_blank"
                  rel="noopener noreferrer">
                  <div className="bg-[#F68507] text-white py-3 font-desc font-bold md:text-[32px] text-[20px] px-2 rounded-md text-center hover:bg-orange-600 transition-colors duration-200">
                    {contact.nomor_hp} ({contact.nama_cs})
                  </div>
                </a>
              ))
            ) : (
              <a href={WA_FALLBACK} target="_blank" rel="noopener noreferrer">
                <div className="bg-[#F68507] text-white py-3 font-desc font-bold md:text-[32px] text-[20px] px-2 rounded-md text-center hover:bg-orange-600 transition-colors duration-200">
                  Hubungi Kami Sekarang
                </div>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactCs;
