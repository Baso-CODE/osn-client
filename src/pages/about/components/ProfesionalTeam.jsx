const ProfesionalTeam = () => {
  return (
    <section className="bg-white flex justify-center my-28 items-center">
      <div className="max-w-[1240px] px-2">
        <div className="container mx-auto">
          <div className="flex flex-col justify-center items-center mb-[28px]">
            <h1 className="text-[32px] md:text-[48px] lg:text-[64px] font-bold font-title text-center text-[#133b79] max-w-full md:max-w-[469px] leading-tight">
              Our Professional Team
            </h1>
            <div className="mt-8">
              <img
                loading="lazy"
                src="/images/staff/karyawan-edumatrix-indonesia.webp"
                alt="Tim profesional di EDUMATRIX Indonesia yang terdiri dari mentor berpengalaman di bidangnya, siap mendukung perjalanan pendidikan dan kesuksesan setiap siswa dengan pendekatan terbaik."
                className="max-w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfesionalTeam;
