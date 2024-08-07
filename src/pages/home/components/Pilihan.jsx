const Pilihan = () => {
  return (
    <section className="relative  mt-20 lg:mt-0 ">
      <div className="relative w-full h-full">
        <img
          src="/images/pilihan.png"
          alt=""
          className="w-full h-[100%] object-cover"
        />
      </div>
      <div className="absolute top-0 left-0 w-full flex items-center justify-between sm:flex-wrap flex-wrap    lg:flex-nowrap">
        <div className="lg:mt-[-40px] mt-[-42px]  flex-shrink-0">
          <img
            src="/images/belajar.png"
            alt="Student"
            className="h-[210px] w-[210px] sm:h-[300px] sm:w-[300px] md:h-[400px] md:w-[400px] lg:w-[450px] lg:h-[450px] xl:w-[600px] xl:h-[600px] object-left"
          />
        </div>
        <div className="relative flex flex-col items-center justify-center md:mt-[-60px]  mt-0 lg:mt-[-40px] xl:mt-0 px-4 sm:px-6 lg:px-8 md:w-[45%] w-[40%]">
          <h2 className="text-white hidden md:flex xl:mb-[45px] lg:mb-[35px] text-center justify-center font-bold  md:text-[25px] lg:text-[35px] xl:text-[40px] xl:w-[491px] xl:h-[59px] lg:w-[400px] lg:h-[50px] ">
            Pilih Metode Belajarmu
          </h2>
          <div className="flex flex-col   gap-2 sm:gap-2 lg:gap-4">
            <button className="bg-[#09A76D] uppercase font-title font-bold text-sm sm:text-lg md:text-xl lg:text-[40px] xl:text-[48px] text-white py-2 px-4 sm:py-3 sm:px-6 rounded-xl lg:rounded-3xl w-[150px] sm:w-[240px] lg:w-[360px] lg:h-[70px]  xl:w-[420px] xl:h-[92px]">
              Online
            </button>
            <button className="bg-[#C41926] uppercase font-title font-bold text-sm sm:text-lg md:text-xl lg:text-[40px] xl:text-[48px] text-white py-2 px-4 sm:py-3 sm:px-6 rounded-xl lg:rounded-3xl w-[150px] sm:w-[240px] lg:w-[360px]  lg:h-[70px] xl:w-[420px] xl:h-[92px]">
              Offline
            </button>
          </div>
        </div>
      </div>
      <div className="absolute w-[100%] h-[26%] sm:h-[25%] md:h-[28%] lg:h-[22%] xl:h-[20%] lg:mt-[-60px]  bg-[#04397D]"></div>
    </section>
  );
};

export default Pilihan;
