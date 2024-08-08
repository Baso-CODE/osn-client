function SuccessStory() {
  return (
    <div className="flex justify-center items-center bg-[#04397D] min-h-screen  py-10 xl:min-h-screen lg:min-h-[60vh]">
      <div className="flex flex-col gap-8 max-w-[1240px] w-full p-4 rounded-lg shadow-xl">
        <div className=" flex items-center justify-center">
          <h2 className=" text-[28px] leading-[45px] sm:text-[35px] lg:text-[37px] lg:leading-[50px]  text-[#FFFFFF]  font-bold font-title text-center xl:w-[245px] xl:leading-[59px]  xl:text-[40px]">
            Success Story
          </h2>
        </div>
        <div className="flex gap-8  items-center justify-center lg:flex-row flex-col ">
          <div className="flex flex-col gap-4">
            <img
              src="/images/succes_story/hananAhmad.png"
              alt="Hanan Ahmad Wafir"
              className="lg:w-[502px] lg:h-[800px] rounded-md"
            />
          </div>
          <div className="flex flex-col gap-4">
            <img
              src="/images/succes_story/asytarWijdan.png"
              alt="Asytar Wijdan Syauqy"
              className="lg:w-[502px] lg:h-[800px] rounded-md"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default SuccessStory;
