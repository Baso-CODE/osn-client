const FooterEduMatrix = () => {
  return (
    <div className="bg-[#04397D]">
      <div className="  text-white p-10">
        <div className="flex justify-between items-center mb-8">
          <h1 className="sm:text-[36px] text-[30px] font-title font-bold">
            Edumatrix Indonesia
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-lg font-bold font-title mb-2">Office:</h2>
            <p className="mb-4 font-desc">
              Ruko Permai Monjali, Jalan Monjali No 3, Kutu Dukuh, Sinduadi,
              Mlati, Sleman, Yogyakarta 5524
            </p>
            <h3 className="text-lg font-bold font-title mb-4">
              Telepon Kantor:
            </h3>
            <ul className=" mb-2">
              <li className=" font-desc">0821-7414-4728 (Kak Iva)</li>
              <li className=" font-desc">0812-1636-5729 (Kak Nia)</li>
            </ul>

            <ul>
              <li className=" font-desc">08.30 - 17.00 WIB Senin s.d Jumat</li>
              <li className=" font-desc">08.30 - 13.00 WIB Sabtu</li>
            </ul>

            <h4 className="text-lg  font-title font-bold mt-4">Member of:</h4>
            <p className=" font-desc">Hilpi</p>
          </div>
          <div className="flex flex-col items-center">
            <h2 className="text-lg font-title font-bold mb-4">
              Our Students are From
            </h2>
            <div className=" items-center">
              <img
                src="/images/negara/negara.png"
                alt="Country Flag"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-xs font-title">
          Copyright 2024 - MATRIX - ONLINE & OFFLINE - Les Privat Online
          Indonesia dan Les Privat Profesional Datang ke Rumah di Jabodetabek
        </p>
        <p className="text-center text-xs font-title">
          Pusat Les Privat Nasional & Internasional Jabodetabek (Jakarta, Bogor,
          Depok, Tangerang, Tangsel, Bekasi)
        </p>
      </div>
    </div>
  );
};

export default FooterEduMatrix;
