import { useState } from "react";
import detailContent from "./DetailContentPendidikan";

const TingkatPendidikan = () => {
  const [selectedLevel, setSelectedLevel] = useState(null);

  const handleButtonClick = (level) => {
    setSelectedLevel(level === selectedLevel ? null : level);
  };

  const getButtonClass = (level) => {
    return selectedLevel === level
      ? "bg-[#FEB137] text-white font-bold font-title w-[380px] text-[40px] py-2 rounded-[28px] mt-[-10px]"
      : "bg-[#133B79] text-white font-bold font-title w-[380px] text-[40px] py-2 rounded-[28px] mt-[-10px]";
  };

  return (
    <section className="flex flex-col py-8 items-center min-h-[130vh] xl:min-h-[120vh] lg:min-h-screen bg-white container mx-auto">
      <div className="max-w-[1240px] w-full px-4">
        <div className="flex justify-center items-center mb-[135px]">
          <h1 className="text-[40px] font-bold font-title  text-center  leading-10  text-blue-900">
            Pilih Tingkat Pendidikanmu
          </h1>
        </div>
        <div className="flex gap-6 mt-8 w-full flex-wrap xl:flex-nowrap justify-center">
          <div className="flex flex-col items-center flex-1">
            <img
              src="/images/tingkat-pendidikan/sd.png"
              alt="SD"
              className="w-[247px] h-[352px]"
            />
            <button
              onClick={() => handleButtonClick("SD")}
              className={getButtonClass("SD")}>
              SD
            </button>
            {selectedLevel === "SD" && detailContent.SD}
          </div>
          <div className="flex flex-col items-center flex-1">
            <img
              src="/images/tingkat-pendidikan/smp.png"
              alt="SMP"
              className="w-[190px] h-[352px] object-contain"
            />
            <button
              onClick={() => handleButtonClick("SMP")}
              className={getButtonClass("SMP")}>
              SMP
            </button>
            {selectedLevel === "SMP" && detailContent.SMP}
          </div>
          <div className="flex flex-col items-center flex-1 lg:w-full">
            <img
              src="/images/tingkat-pendidikan/sma.png"
              alt="SMA"
              className="w-[266px] h-[352px]"
            />
            <button
              onClick={() => handleButtonClick("SMA")}
              className={getButtonClass("SMA")}>
              SMA
            </button>
            {selectedLevel === "SMA" && detailContent.SMA}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TingkatPendidikan;
