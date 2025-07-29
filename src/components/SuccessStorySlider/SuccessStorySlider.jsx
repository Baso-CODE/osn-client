import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import { getAllSuccesStorysIsDeleted } from "../../request/succesStory/getAllDeletedSuccessStory";
import { imageUrlClient } from "../../utils/imageUrlClient";

const SuccessStorySlider = () => {
  const [successStories, setSuccessStories] = useState([]);

  useEffect(() => {
    const fetchSuccessStories = async () => {
      try {
        const result = await getAllSuccesStorysIsDeleted();
        if (Array.isArray(result.data)) {
          setSuccessStories(result.data);
        } else {
          console.warn(
            "API did not return an array for success stories:",
            result
          );
          setSuccessStories([]);
        }
      } catch (error) {
        console.error("Failed to fetch success stories", error);
        setSuccessStories([]);
      }
    };
    fetchSuccessStories();
  }, []);

  if (successStories.length === 0) {
    return null;
  }

  return (
    <section
      className="py-8 sm:py-12 overflow-hidden 
                         bg-gradient-to-r from-[#04397d] to-[#023ea9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold font-title text-white text-center mb-4 sm:mb-6 drop-shadow-md">
          Kisah Sukses Alumni Kami
        </h2>

        <p className="text-lg sm:text-xl text-white text-center mb-8 sm:mb-12 max-w-3xl mx-auto opacity-90 leading-normal font-desc">
          Mereka adalah bukti nyata keberhasilan program bimbingan kami.
          Bergabunglah dengan Edumatrix Indonesia dan jadilah kisah sukses
          berikutnya!
        </p>

        <div className="overflow-hidden whitespace-nowrap py-4">
          <Marquee
            direction="left"
            speed={50}
            pauseOnHover={true}
            gradient={true}
            gradientColor={[4, 57, 125]}>
            {successStories.map((story, index) => (
              <div key={index} className="inline-block mx-4">
                <img
                  src={`${imageUrlClient}/succesStory-images/${story.image}`}
                  alt="Kisah Sukses Alumni Edumatrix Indonesia"
                  className="rounded-md w-auto h-[25rem] sm:h-[30rem] object-cover shadow-lg"
                  loading="lazy"
                />
              </div>
            ))}
          </Marquee>
          <div>
            <img
              src="/images/daftar-siswa-edumatrix-osn-2024-2025.webp"
              alt="Daftar Siswa Edumatrix OSN 2024-2025"
              className="rounded-xl"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuccessStorySlider;
