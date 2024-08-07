function OurTeachers() {
  return (
    <div className="flex justify-center  bg-[#04397D] min-h-screen py-5 xl:min-h-[80vh]   md:min-h-[60vh]">
      <div className="flex flex-col gap-8 max-w-[1240px] w-full p-4 rounded-lg shadow-xl">
        <div className=" flex items-center justify-center">
          <h2 className="  text-[28px]  leading-8 sm:text-[35px] lg:text-[37px] lg:leading-[50px] last: text-[#FFFFFF]  font-bold font-title text-center xl:w-[535px] h-[59px] xl:leading-[59px]  xl:text-[40px]">
            Our Professional Master Teacher
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:mt-[60px] ">
          <div className="bg-gray-200 rounded-[19px] p-4  lg:w-[224px] lg:h-[318px] h-[400px] w-[90%]   mx-auto">
            {/* Content for card 1 */}
          </div>
          <div className="bg-gray-200 rounded-[19px] p-4  lg:w-[224px] lg:h-[318px] h-[400px] w-[90%] mx-auto">
            {/* Content for card 2 */}
          </div>
          <div className="bg-gray-200 rounded-[19px] p-4  lg:w-[224px] lg:h-[318px] h-[400px] w-[90%] mx-auto">
            {/* Content for card 3 */}
          </div>
          <div className="bg-gray-200 rounded-[19px] p-4  lg:w-[224px] lg:h-[318px] h-[400px] w-[90%] mx-auto">
            {/* Content for card 4 */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default OurTeachers;
