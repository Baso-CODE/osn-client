/* eslint-disable react/prop-types */
import { useNavigate } from "react-router-dom";
import { formatDate } from "../../../utils/formatDateClient";
import { imageUrlClient } from "../../../utils/imageUrlClient";

const BlogsCard = ({ posts }) => {
  const navigate = useNavigate();
  return (
    <div className=" flex justify-center items-center mt-[4vh] pb-[6vh]">
      <div className=" max-w-[1240px] w-full">
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3
   px-2 xl:px-0">
          {posts.map((item) => (
            <div
              key={item.id}
              className="m-4 cursor-pointer"
              onClick={() => navigate("detail-blog/" + item.slug)}>
              <img
                loading="eager"
                src={`${imageUrlClient}/articlequill-images/${item.mainImage}`}
                className="w-full rounded-2xl
         object-cover h-[200px]"
                alt={`Artikel Blog Edumatrix Indonesia - ${item.title}: ${item.description}. Temukan informasi pendidikan berkualitas dan tips belajar yang bermanfaat untuk siswa di Edumatrix Indonesia.`}
              />
              <h3 className="text-[#FFD700] mt-3 font-title_blog">
                Edumatrix Education
              </h3>
              {/* <h3 className="text-red-500 mt-3">{item.tag}</h3> */}
              <h3 className="font-bold mt-3 text-white font-title_blog">
                {item.title}
              </h3>
              <h3 className="line-clamp-3 text-[#EAEAEA] mt-3 font-desc">
                {item.description}
              </h3>
              <div className="flex items-center mt-5">
                <img
                  loading="eager"
                  src="/images/logo_edm.webp"
                  alt="Logo Edumatrix Indonesia, platform pendidikan untuk siswa dengan berbagai layanan dan artikel edukatif"
                  className="w-[35px] rounded-full"
                />
                <div className="ml-2">
                  <h3 className="font-bold text-[12px] text-white font-title_blog">
                    {item.authorName}
                  </h3>
                  <h3 className="text-[#B0C4DE] text-[10px] font-title_blog">
                    {formatDate(item.publishDate)}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogsCard;
