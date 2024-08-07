import {
  AiOutlineBulb,
  AiOutlineCheckCircle,
  AiOutlineCheckSquare,
  AiOutlineStar,
  AiOutlineUser,
} from "react-icons/ai";
import { TbMessageCircleQuestion } from "react-icons/tb";
const Program = () => {
  return (
    <section className="bg-white flex justify-center mt-28 items-center">
      <div className=" max-w-[1240px]  px-4">
        <div className="container mx-auto">
          <div className="flex justify-center items-center mb-16">
            <h1 className="text-[40px] font-bold font-title text-center text-blue-900">
              Fitur Program
            </h1>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            <div className="bg-[#04397D] rounded-3xl p-8 text-white">
              <div className="flex items-center mb-2">
                <div className="bg-white p-1 rounded-full">
                  <AiOutlineCheckCircle className="bg-transparent text-blue-900" />
                </div>
                <h2 className="ml-1 font-medium text-lg">Program Terlengkap</h2>
              </div>
              <div className="flex  justify-center">
                <div className=" flex lg:flex-row">
                  <p className="text-sm font-desc leading-5 font-[500]">
                    Lorem ipsum dolor sit amet consectetur. Vulputate euismod
                    eget adipiscing odio velit commodo curabitur. Facilisis arcu
                    blandit amet at gravida.
                  </p>
                  <img
                    src="/images/program/terlengkap.png"
                    alt=""
                    className=" w-[112px] h-[112px]"
                  />
                </div>
              </div>
            </div>
            <div className="bg-orange-500 rounded-3xl p-8 text-white">
              <div className="flex items-center mb-2">
                <div className="bg-white p-1 rounded-full">
                  <AiOutlineStar className="bg-transparent text-orange-500" />
                </div>
                <h2 className="ml-1 font-medium text-lg">
                  Pengajar Berkualitas
                </h2>
              </div>
              <div className="flex  justify-center">
                <div className=" flex lg:flex-row">
                  <p className="text-sm font-desc font-[500] leading-5">
                    Lorem ipsum dolor sit amet consectetur. Vulputate euismod
                    eget adipiscing odio velit commodo curabitur. Facilisis arcu
                    blandit amet at gravida.
                  </p>
                  <img
                    src="/images/program/berkualitas.png"
                    alt=""
                    className=" w-[112px] h-[112px]"
                  />
                </div>
              </div>
            </div>
            <div className="bg-[#04397D] rounded-3xl p-8 text-white">
              <div className="flex items-center mb-2">
                <div className="bg-white p-1 rounded-full">
                  <AiOutlineBulb className="bg-transparent text-blue-900" />
                </div>
                <h2 className="ml-1 font-medium text-lg">Smart Methode</h2>
              </div>
              <div className="flex  justify-center">
                <div className=" flex lg:flex-row">
                  <p className="text-sm font-desc font-[500] leading-5">
                    Lorem ipsum dolor sit amet consectetur. Vulputate euismod
                    eget adipiscing odio velit commodo curabitur. Facilisis arcu
                    blandit amet at gravida.
                  </p>
                  <img
                    src="/images/program/methode.png"
                    alt=""
                    className=" w-[112px] h-[112px]"
                  />
                </div>
              </div>
            </div>
            <div className="bg-orange-500 rounded-3xl p-8 text-white">
              <div className="flex items-center mb-2">
                <div className="bg-white p-1 rounded-full">
                  <AiOutlineUser className="bg-transparent text-orange-500" />
                </div>
                <h2 className="ml-1 font-medium text-lg">Kurikulum Personal</h2>
              </div>
              <div className="flex  justify-center">
                <div className=" flex lg:flex-row">
                  <p className="text-sm font-desc leading-5 font-[500]">
                    Lorem ipsum dolor sit amet consectetur. Vulputate euismod
                    eget adipiscing odio velit commodo curabitur. Facilisis arcu
                    blandit amet at gravida.
                  </p>
                  <img
                    src="/images/program/personal.png"
                    alt=""
                    className=" w-[112px] h-[112px]"
                  />
                </div>
              </div>
            </div>
            <div className="bg-[#04397D] rounded-3xl p-8 text-white">
              <div className="flex items-center mb-2">
                <div className="bg-white p-1 rounded-full">
                  <TbMessageCircleQuestion className="bg-transparent text-blue-900" />
                </div>
                <h2 className="ml-1 font-medium text-lg">Intensive Quiz</h2>
              </div>
              <div className="flex  justify-center">
                <div className=" flex lg:flex-row">
                  <p className="text-sm font-desc leading-5 font-[500]">
                    Lorem ipsum dolor sit amet consectetur. Vulputate euismod
                    eget adipiscing odio velit commodo curabitur. Facilisis arcu
                    blandit amet at gravida.
                  </p>
                  <img
                    src="/images/program/quiz.png"
                    alt=""
                    className=" w-[112px] h-[112px]"
                  />
                </div>
              </div>
            </div>
            <div className="bg-orange-500 rounded-3xl p-8 text-white">
              <div className="flex items-center mb-2">
                <div className="bg-white p-1 rounded-full">
                  <AiOutlineCheckSquare className="bg-transparent text-orange-500" />
                </div>
                <h2 className="ml-1 font-medium text-lg">Quality Control</h2>
              </div>
              <div className="flex  justify-center">
                <div className=" flex lg:flex-row">
                  <p className="text-sm font-desc leading-5 font-[500]">
                    Lorem ipsum dolor sit amet consectetur. Vulputate euismod
                    eget adipiscing odio velit commodo curabitur. Facilisis arcu
                    blandit amet at gravida.
                  </p>
                  <img
                    src="/images/program/control.png"
                    alt=""
                    className=" w-[112px] h-[112px]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Program;
