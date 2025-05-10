import { useEffect, useState } from "react";
import { getAllPromoIsDeleted } from "../../../request/promo/getAllIsDeletedPromo";
import { imageUrlClient } from "../../../utils/imageUrlClient";

const Promo = () => {
  const [dataPromo, setDataPromo] = useState([]);

  useEffect(() => {
    const fetchPromo = async () => {
      try {
        const promoResult = await getAllPromoIsDeleted();
        setDataPromo(promoResult.data);
      } catch (error) {
        console.error("Error fetching promo data:", error);
      }
    };
    fetchPromo();
  });
  // const { promos } = useData();

  return (
    <div className=" bg-[#04397D] text-white flex flex-col items-center justify-center py-8">
      <div className="flex flex-col gap-8 max-w-[1240px] w-full px-2 rounded-lg">
        <div className="flex flex-col lg:flex-row lg:flex-wrap gap-4 justify-center items-center">
          {dataPromo?.map((item, index) => (
            <img
              loading="lazy"
              key={index}
              src={`${imageUrlClient}/promo-images/${item.image}`}
              alt="promo"
              className="w-auto max-w-full xl:max-w-[1031px] h-auto rounded-lg shadow-2xl"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Promo;
