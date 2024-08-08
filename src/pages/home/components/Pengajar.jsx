const teachers = [
  {
    name: "Aida Nadia",
    degree: "Kimia Murni S2 UI",
    img: "/images/pengajar/aida-nadia.png",
  },
  {
    name: "Aisyah Juwita S",
    degree: "Kimia S2 ITB",
    img: "/images/pengajar/aisyah-juwita.png",
  },
  {
    name: "Aisyah Qurrota 'A",
    degree: "Sastra Indonesia S1 UI",
    img: "/images/pengajar/aisyah-qurota.png",
  },
  {
    name: "Alisa Shinsetsu S.",
    degree: "Kimia S2 UI",
    img: "/images/pengajar/aliysia.png",
  },
  {
    name: "Amaliyah Bajri",
    degree: "Pend. B. Inggris S1 UNY",
    img: "/images/pengajar/amalia.png",
  },
  {
    name: "Anis Fatikah",
    degree: "Bahasa Indonesia S2 UNS",
    img: "/images/pengajar/anis.png",
  },
  {
    name: "Dariatul Jannah",
    degree: "Biologi S1 IPB",
    img: "/images/pengajar/dariatul.png",
  },
  {
    name: "Elsi Anggiya N.",
    degree: "Pendidikan Kimia S1 UP",
    img: "/images/pengajar/elsi.png",
  },
  {
    name: "Gracia Monalisa S",
    degree: "Matematika S2",
    img: "/images/pengajar/gracia.png",
  },
  {
    name: "Iis Khusnul K.",
    degree: "Matematika Terapan S2 IPB",
    img: "/images/pengajar/kusnul.png",
  },
  {
    name: "M. Faisal Arifin",
    degree: "Meteorologi Terapan S1 IPB",
    img: "/images/pengajar/faisal.png",
  },
  {
    name: "M. Tolib",
    degree: "Ilmu Kedokteran Molekuler S2 UGM",
    img: "/images/pengajar/tolib.png",
  },
];

const Pengajar = () => {
  return (
    <div className=" flex justify-center min-h-screen">
      <div className="py-10 bg-white max-w-[1240px]  w-full p-4">
        <h2 className="text-center text-[#133B79] text-2xl font-bold font-title lg:text-[40px] xl:h-[59px] mb-10">
          Our Professional Master Teacher
        </h2>
        <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 ">
          {teachers.map((teacher, index) => (
            <div
              key={index}
              className="text-center p-4 border rounded-lg shadow-lg">
              <img
                src={teacher.img}
                alt={teacher.name}
                className="w-[130px] h-[130px] rounded-full mx-auto mb-2 border-4 border-white shadow-md"
              />
              <h3 className="text-lg font-semibold">{teacher.name}</h3>
              <p className="bg-[#004EB2] text-white px-2 py-1 inline-block rounded w-full">
                {teacher.degree}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pengajar;
