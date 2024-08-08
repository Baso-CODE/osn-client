const Promo = () => {
  return (
    <div className="xl:min-h-screen  lg:h-[70vh] h-[40vh]  bg-[#04397D]  text-white flex flex-col items-center justify-center ">
      <div className="flex flex-col gap-8 max-w-[1240px] w-full px-4  rounded-lg my-5 ">
        <div className=" flex items-center justify-center">
          <img
            src="/images/promo/merdeka.png"
            alt="promo"
            className="w-auto xl:max-w-[1031px] h-auto rounded-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default Promo;
