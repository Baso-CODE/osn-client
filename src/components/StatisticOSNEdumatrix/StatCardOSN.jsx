/* eslint-disable react/prop-types */
import { useRef } from "react";
import { useCountingAnimation } from "./useCountingAnimation";

const StatCardOSN = ({ stat }) => {
  const cardRef = useRef(null);
  const animatedValue = useCountingAnimation(
    stat.value,
    2000,
    0,
    false,
    cardRef
  );

  return (
    <div
      ref={cardRef}
      className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center justify-center text-center 
                 transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
      <img
        src={stat.image}
        alt={stat.alt}
        className="w-[9rem] h-auto mb-4 object-fill"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "https://placehold.co/64x64/cccccc/333333?text=Icon";
        }}
      />
      <p className="text-5xl font-bold text-[#0f4787] mb-2">{animatedValue}</p>
      <p className="text-lg font-medium text-gray-600 font-title">
        {stat.unit}
      </p>
    </div>
  );
};

export default StatCardOSN;
