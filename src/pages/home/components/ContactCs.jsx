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
          {/* CONTACT BUTTONS */}
          <div className="mx-auto flex max-w-md flex-col gap-3 lg:mx-0">
            {contactCsData?.length > 0 ? (
              contactCsData.map((contact) => (
                <a
                  key={contact.id}
                  href={contact.link_cta || WA_FALLBACK}
                  onClick={() => handleClick(contact)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    group
                    relative
                    flex
                    min-h-[58px]
                    w-full
                    items-center
                    justify-center
                    overflow-hidden
                    rounded-[20px]
                    border
                    border-white/20
                    px-4
                    py-3
                    font-desc
                    text-[20px]
                    font-bold
                    text-white
                    shadow-[0_12px_28px_rgba(0,20,55,0.18),inset_0_1px_0_rgba(255,255,255,0.24)]
                    backdrop-blur-[18px]
                    backdrop-saturate-[180%]
                    transition-all
                    duration-500
                    hover:-translate-y-0.5
                    hover:shadow-[0_18px_36px_rgba(0,20,55,0.22),inset_0_1px_0_rgba(255,255,255,0.30)]
                    md:text-[28px]
                  "
                  style={{
                    background: [
                      "linear-gradient(145deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.04) 42%, transparent 70%)",
                      "radial-gradient(circle at 18% -20%, rgba(255,255,255,0.18) 0%, transparent 38%)",
                      "linear-gradient(135deg, #F68507 0%, #F79B1E 55%, #F6A72C 100%)",
                    ].join(", "),
                  }}>
                  {/* TOP SPECULAR */}
                  <span
                    aria-hidden="true"
                    className="
                      pointer-events-none
                      absolute
                      inset-x-[10%]
                      top-0
                      h-px
                      bg-linear-to-r
                      from-transparent
                      via-white/55
                      to-transparent
                    "
                  />

                  {/* INNER EDGE */}
                  <span
                    aria-hidden="true"
                    className="
                      pointer-events-none
                      absolute
                      inset-[1px]
                      rounded-[19px]
                      border
                      border-white/10
                    "
                  />

                  {/* HOVER SHINE */}
                  <span
                    aria-hidden="true"
                    className="
                      pointer-events-none
                      absolute
                      -left-[65%]
                      top-0
                      h-full
                      w-[30%]
                      skew-x-[-20deg]
                      bg-linear-to-r
                      from-transparent
                      via-white/25
                      to-transparent
                      opacity-0
                      transition-all
                      duration-700
                      group-hover:left-[125%]
                      group-hover:opacity-100
                    "
                  />

                  <span className="relative z-10">
                    {contact.nomor_hp} ({contact.nama_cs})
                  </span>
                </a>
              ))
            ) : (
              <a
                href={WA_FALLBACK}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  group
                  relative
                  flex
                  min-h-[58px]
                  w-full
                  items-center
                  justify-center
                  overflow-hidden
                  rounded-[20px]
                  border
                  border-white/20
                  px-4
                  py-3
                  font-desc
                  text-[20px]
                  font-bold
                  text-white
                  shadow-[0_12px_28px_rgba(0,20,55,0.18),inset_0_1px_0_rgba(255,255,255,0.24)]
                  backdrop-blur-[18px]
                  backdrop-saturate-[180%]
                  transition-all
                  duration-500
                  hover:-translate-y-0.5
                  md:text-[28px]
                "
                style={{
                  background: [
                    "linear-gradient(145deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.04) 42%, transparent 70%)",
                    "radial-gradient(circle at 18% -20%, rgba(255,255,255,0.18) 0%, transparent 38%)",
                    "linear-gradient(135deg, #F68507 0%, #F79B1E 55%, #F6A72C 100%)",
                  ].join(", "),
                }}>
                <span
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute
                    inset-x-[10%]
                    top-0
                    h-px
                    bg-linear-to-r
                    from-transparent
                    via-white/55
                    to-transparent
                  "
                />

                <span
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute
                    inset-[1px]
                    rounded-[19px]
                    border
                    border-white/10
                  "
                />

                <span
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute
                    -left-[65%]
                    top-0
                    h-full
                    w-[30%]
                    skew-x-[-20deg]
                    bg-linear-to-r
                    from-transparent
                    via-white/25
                    to-transparent
                    opacity-0
                    transition-all
                    duration-700
                    group-hover:left-[125%]
                    group-hover:opacity-100
                  "
                />

                <span className="relative z-10">Hubungi Kami Sekarang</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactCs;
