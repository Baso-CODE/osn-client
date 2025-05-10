import { useEffect, useState } from "react";
import { getAllPengajarIsDeleted } from "../../../request/pengajar/getAllIsDeletedPengajar";
import { imageUrlClient } from "../../../utils/imageUrlClient";

const Pengajar = () => {
  // const { teachers } = useData();
  const [pengajarData, setPengajarData] = useState([]);

  useEffect(() => {
    const fetchPengajarData = async () => {
      try {
        const result = await getAllPengajarIsDeleted();
        setPengajarData(result.data);
      } catch (error) {
        console.error("Error fetching pengajar data:", error);
      }
    };
    fetchPengajarData();
  });

  return (
    <div className=" flex justify-center min-h-screen">
      <div className="py-10 bg-white max-w-[1240px]  w-full p-2">
        <h2 className="text-center text-[#133B79] text-2xl font-bold font-title lg:text-[40px] xl:h-[59px] mb-10">
          Our Professional Master Teacher
        </h2>
        <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 ">
          {pengajarData?.map((teacher, index) => (
            <div
              key={index}
              className="text-center p-4 border rounded-lg shadow-lg">
              <img
                loading="lazy"
                src={`${imageUrlClient}/pengajar-images${teacher.foto_pengajar}`}
                alt={teacher.nama_pengajar}
                className="w-[130px] h-[130px] rounded-full mx-auto mb-2 border-4 border-white shadow-md"
                width="328"
                height="328"
              />
              <h3 className="text-lg font-semibold text-[#111827]">
                {teacher.nama_pengajar}
              </h3>
              <p className="bg-[#004EB2] text-white px-2 py-1 inline-block rounded w-full">
                {teacher.university}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pengajar;
