const ContactCs = () => {
  return (
    <div className="flex justify-center bg-[#04397D] text-white ">
      <div className="flex flex-col lg:flex-row items-center justify-between max-w-[1240px] w-full p-4 my-10">
        <div className="lg:w-1/2 ">
          <h1 className="lg:text-[40px] text-[28px] sm:text-[35px] font-bold font-title mb-4 leading-10">
            Kini Saatnya Menjadi Juara Bersama Edumatrix
          </h1>
          <p className="text-[16px] my-6 font-desc font-bold">
            Ribuan siswa telah bergabung dan mendapatkan pendampingan belajar
            terbaik dari Edumatrix. Klik Daftar untuk mengisi Form Registrasi
            Siswa atau konsultasikan kebutuhan Anda, segera hubungi:
          </p>
          <div className="space-y-4">
            <div className="bg-[#F68507] text-white py-3 font-desc font-bold md:text-[32px] text-[26px] px-2 rounded-md text-center">
              0821-7414-4728 (Kak Iva)
            </div>
            <div className="bg-[#F68507] text-white py-3 font-desc font-bold md:text-[32px] text-[26px] px-2 rounded-md text-center">
              0812-1552-3902 (Kak Eka)
            </div>
            <div className="bg-[#F68507] text-white py-3 font-desc font-bold md:text-[32px]  text-[26px] px-2 rounded-md text-center">
              0856-0042-2188 (Kak Sari)
            </div>
            <div className="bg-[#F68507] text-white py-3 font-desc font-bold md:text-[32px] text-[26px] px-2 rounded-md text-center">
              0821-7414-4728 (Kak Iva)
            </div>
          </div>
        </div>
        <div className="lg:w-1/2 p-4 flex justify-center">
          <img
            src={"/images/contactCs.png"}
            alt="Student with Trophy"
            className="rounded-md xl:w-[388px] h-auto"
          />
        </div>
      </div>
    </div>
  );
};

export default ContactCs;
