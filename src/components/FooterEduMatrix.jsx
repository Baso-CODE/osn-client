import { Link } from "react-router-dom";

const FooterEduMatrix = () => {
  // let contactData: ContactCs[] = [];

  // contactData = await getAllIsDeletedContactCsFooter();

  // const finalContacts =
  //   contactData.length > 0 ? contactData : dummyContactCsData;
  const contactData = [
    // {
    //   id: 1,
    //   nomor_hp: "0858-1509-5359",
    //   nama_cs: "Kak Nevita",
    //   link_cta:
    //     "https://api.whatsapp.com/send?phone=6285815095359&text=Halo%20Kak%20Nevita%2C%20Saya%20ingin%20tanya%20program%20belajar%20OSN%20yang%20ada%20di%20Edumatrix%20Indonesia.%20Apa%20saja%20jenis%20program%20belajar%20dan%20pilihan%20paket.%0A%0AInfo%20dari%3A%20https%3A%2F%2Folimpiade.edumatrix-indonesia.com%2F",
    //   isDeleted: false,
    //   weight: 3,
    //   display_order: 1,
    // },

    // {
    //   id: 1,
    //   nomor_hp: "0857-1221-7876",
    //   nama_cs: "Kak Sari",
    //   link_cta:
    //     "https://api.whatsapp.com/send?phone=6285712217876&text=Halo%20Kak%20Sari%2C%20Saya%20ingin%20tanya%20program%20belajar%20OSN%20yang%20ada%20di%20Edumatrix%20Indonesia.%20Apa%20saja%20jenis%20program%20belajar%20dan%20pilihan%20paket.%0A%0AInfo%20dari%3A%20https%3A%2F%2Folimpiade.edumatrix-indonesia.com%2F",
    //   isDeleted: false,
    //   weight: 1,
    //   display_order: 6,
    // },
    {
      id: 2,
      nomor_hp: "0812-1552-3902",
      nama_cs: "Kak Asyah",
      link_cta:
        "https://api.whatsapp.com/send?phone=6281215523902&text=Halo%20Kak%20Asyah%2C%20Saya%20ingin%20tanya%20program%20belajar%20OSN%20yang%20ada%20di%20Edumatrix%20Indonesia.%20Apa%20saja%20jenis%20program%20belajar%20dan%20pilihan%20paket.%0A%0AInfo%20dari%3A%20https%3A%2F%2Folimpiade.edumatrix-indonesia.com%2F",
      isDeleted: false,
      weight: 3,
      display_order: 1,
    },
    // {
    //   id: 3,
    //   nomor_hp: "0821-7414-4728",
    //   nama_cs: "Kak Iva",
    //   link_cta:
    //     "https://api.whatsapp.com/send?phone=6282174144728&text=Halo%20Kak%20Iva%2C%20Saya%20ingin%20tanya%20program%20belajar%20yang%20ada%20di%20Edumatrix%20Indonesia.%20Apa%20saja%20jenis%20program%20belajar%20dan%20pilihan%20paket.%0A%0AInfo%20dari%3A%20https%3A%2F%2Folimpiade.edumatrix-indonesia.com%2F",
    //   isDeleted: false,
    //   weight: 1,
    //   display_order: 2,
    // },
    {
      id: 5,
      nomor_hp: "0857-2454-3040",
      nama_cs: "Kak Putri",
      link_cta:
        "https://api.whatsapp.com/send?phone=6285724543040&text=Halo%20Kak%20Putri%2C%20Saya%20ingin%20tanya%20program%20belajar%20yang%20ada%20di%20Edumatrix%20Indonesia.%20Apa%20saja%20jenis%20program%20belajar%20dan%20pilihan%20paket.%0A%0AInfo%20dari%3A%20https%3A%2F%2Folimpiade.edumatrix-indonesia.com%2F",
      isDeleted: false,
      weight: 1,
      display_order: 4,
    },
  ];

  // Optional: pastikan urut sesuai display_order
  const finalContacts = [...contactData].sort(
    (a, b) => a.display_order - b.display_order,
  );
  const currentYear = new Date().getFullYear();
  return (
    <div className="bg-[#002b63] pb-[calc(4rem+1rem)] md:pb-0 lg:pb-0">
      <div className="  text-white md:p-10 p-4 max-w-[1240px] mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="sm:text-[36px] text-[30px] font-title font-bold">
            Edumatrix Indonesia
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* col 1 */}
          <div>
            <h3 className="text-lg font-bold font-title mb-2">Office:</h3>
            <p className="mb-4 font-desc">
              Ruko Permai Monjali, Jalan Monjali No 3, Kutu Dukuh, Sinduadi,
              Mlati, Sleman, Yogyakarta 5524
            </p>
            <h3 className="text-lg font-bold font-title mb-0">
              Telepon Kantor:
            </h3>
            <ul className=" mb-2">
              {finalContacts.map((admin, index) => (
                <li key={index} className="font-desc">
                  <Link
                    href={admin.link_cta ?? "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-underline font-medium">
                    <span>{admin.nama_cs}:</span> {admin.nomor_hp}
                  </Link>
                </li>
              ))}
              {/* <li className=" font-desc">0821-7414-4728 (Kak Iva)</li>
              <li className=" font-desc">0812-1636-5729 (Kak Nia)</li> */}
            </ul>

            {/* <ul>
              <li className=" font-desc">08.30 - 17.00 WIB Senin s.d Jumat</li>
              <li className=" font-desc">08.30 - 13.00 WIB Sabtu</li>
            </ul> */}

            {/* <h3 className="text-lg font-title font-bold mt-4 flex flex-col">
              Member of:
              <img
                src="/images/negara/hilpi.webp"
                alt="Mitra terpercaya dalam les privat dan bimbingan belajar profesional untuk Olimpiade Sains Nasional (OSN) dan program pendidikan unggulan lainnya."
                className=" w-[70%] h-auto rounded-md"
                width="300"
                loading="lazy"
                height="177"
              />
            </h3> */}
          </div>

          {/* col 2 */}
          <div className="flex flex-col text-start">
            <h3 className="text-lg font-title font-bold mb-2 text-start">
              About Us:
            </h3>
            <div className=" items-center">
              <p className="font-desc text-start">
                Edumatrix Indonesia hadir sebagai mitra terpercaya dalam
                meningkatkan potensi akademik siswa melalui bimbingan belajar
                dan les privat berkualitas untuk berbagai jenjang pendidikan
                (khususnya dalam bidang OSN).
              </p>
              <h3 className="text-lg font-bold font-title mb-0 mt-6">
                Jam Kantor:
              </h3>
              <ul className=" ">
                <li className=" font-desc">
                  08.30 - 17.00 WIB Senin s.d Jumat
                </li>
                <li className=" font-desc">08.30 - 13.00 WIB Sabtu</li>
              </ul>
            </div>
          </div>

          {/* col 3 */}
          <div className="flex flex-col items-center">
            <h3 className="text-lg font-title font-bold mb-4">Contact us:</h3>
            <div className="items-center">
              <a
                href={
                  contactData?.link_cta ||
                  "https://api.whatsapp.com/send?phone=6282174144728&text=Halo%20Kak%20Iva%20saya%20ingin%20tanya%20program%20les%20privat%20OSN%20Edumatrix"
                }
                target="_blank"
                rel="noopener noreferrer">
                <img
                  loading="lazy"
                  src="/images/images-cta.webp"
                  alt="Hubungi kami sekarang untuk layanan les privat berkualitas dari Edumatrix Indonesia. Tersedia program nasional dan internasional yang berfokus pada kesuksesan akademik siswa."
                  className="w-full h-full rounded-lg cursor-pointer"
                  width="600"
                  height="180"
                />
              </a>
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
