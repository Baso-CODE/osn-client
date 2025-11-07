import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllContactCs } from "../../../request/contact/getAllContactCS";

const AllContactCS = () => {
  const [dataContact, setDataContact] = useState([]);

  useEffect(() => {
    const getAllContact = async () => {
      try {
        const response = await getAllContactCs();
        setDataContact(response.data);
      } catch (error) {
        console.error(error);
      }
    };
    getAllContact();
  }, []);

  return (
    <>
      <div className="flex justify-center bg-[#04397D] text-white ">
        <div className="flex flex-col lg:flex-row items-center justify-between max-w-[1240px] w-full p-4 my-10 lg:my-0">
          <div className="lg:w-1/2 w-full mt-5 flex justify-center -order-1 lg:order-none">
            <img
              loading="eager"
              src="/images/heroContact.webp"
              alt="Edumatrix Indonesia - Solusi Terbaik untuk Bimbingan Belajar dan Konsultasi Pendidikan. Hubungi Kami Sekarang untuk Informasi Lebih Lanjut!"
              className="w-full max-w-sm md:max-w-md lg:max-w-none h-auto object-cover rounded-md"
            />
          </div>
          <div className="lg:w-1/2 w-full lg:p-0 p-4 mt-9 lg:mt-0 text-center lg:text-left order-last lg:order-none">
            <h2 className="lg:text-[40px] text-[28px] sm:text-[35px] font-bold font-title mb-4 leading-tight">
              Kini Saatnya Menjadi Juara Bersama Edumatrix
            </h2>
            <p className="text-[16px] my-6 font-desc font-medium max-w-lg mx-auto lg:mx-0">
              Ribuan siswa telah bergabung dan mendapatkan pendampingan belajar
              terbaik dari Edumatrix. Klik Daftar untuk mengisi Form Registrasi
              Siswa atau konsultasikan kebutuhan Anda, segera hubungi:
            </p>
            <div className="space-y-4 max-w-md mx-auto lg:mx-0">
              {dataContact.map((contact, index) => (
                <div key={index}>
                  <Link
                    to={contact.link_cta}
                    target="_blank"
                    rel="noopener noreferrer">
                    <div className="bg-[#F68507] text-white py-3 font-desc font-bold md:text-[25px] text-[20px] px-4 rounded-md text-center hover:bg-orange-600 transition-colors duration-200">
                      {contact.nomor_hp} ({contact.nama_cs})
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
<<<<<<< HEAD
          <div className="lg:w-1/2 md:mt-0 mt-5 flex justify-center relative">
            <img
              loading="eager"
              src="/images/heroContact.webp"
              alt="Edumatrix Indonesia - Solusi Terbaik untuk Bimbingan Belajar dan Konsultasi Pendidikan. Hubungi Kami Sekarang untuk Informasi Lebih Lanjut!"
              className="w-auto h-[70%] object-cover"
            />

            {/* <div className="absolute bottom-0 left-0 right-0 h-[100px] bg-gradient-to-t from-[#04397D] to-transparent rounded-b-md"></div> */}
          </div>
=======
>>>>>>> 9ba0a7dceed29522dbface83a3fd8596c9b658c4
        </div>
      </div>
    </>
  );
};

export default AllContactCS;
