import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import { useParams } from "react-router-dom";
import LoadingSpinner from "../../../components/LoadingSpinner";
import { getArticleBySlug } from "../../../request/article/getArticleBySlugRequets";
import { formatDate } from "../../../utils/formatDateClient";
import { imageUrlClient } from "../../../utils/imageUrlClient";
import Breadcrumb from "./BreadCrumb";

const DetailBlog = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const result = await getArticleBySlug({ slug });
        setPost(result.data);
      } catch (error) {
        console.error("Error fetching post:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [slug]);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="bg-[#F9FAFB] flex justify-center">
      {" "}
      {/* Ganti warna biru dengan yang lebih lembut */}
      <div className="max-w-[1240px] my-10 px-4">
        <Breadcrumb selectedTag={post.tag} />
        <h3 className="text-[#F59E0B] text-[12px] md:text-[16px] font-title_blog">
          Edumatrix Education
        </h3>
        {/* <h3 className="text-red-500 text-[12px]">{post.tag}</h3> */}
        <h1 className="text-[23px] font-bold text-[#111827] font-title_blog">
          {post.title}
        </h1>
        <div className="flex items-center mt-5">
          <img
            loading="eager"
            src="/images/logo_edm.webp"
            className="w-[35px] rounded-full"
            alt="Logo Edumatrix Indonesia, lembaga pendidikan terkemuka yang menyediakan les privat berkualitas tinggi untuk berbagai program, termasuk OSN, dengan pengajaran terbaik dan pendekatan yang disesuaikan untuk membantu siswa meraih prestasi akademik maksimal di tingkat nasional dan internasional"
          />
          <div className="ml-2">
            <h3 className="font-bold text-[12px] text-[#111827 ] font-title_blog">
              {post.authorName}
            </h3>
            <h3 className="text-gray-500 text-[10px]">
              {" "}
              {formatDate(post.publishDate)}
            </h3>
          </div>
        </div>
        <img
          loading="eager"
          src={`${imageUrlClient}/article-images/${post.mainImage}`}
          className="rounded-2xl mt-5 mb-5 w-full"
          alt={`Gambar utama artikel Edumatrix Indonesia berjudul "${post.title}", yang membahas topik pendidikan inovatif, tips belajar efektif, dan les privat terbaik untuk persiapan OSN, dengan pendekatan modern untuk membantu siswa mencapai prestasi luar biasa`}
        />
        <ReactMarkdown className="leading-9 font-desc text-[#6B7280]">
          {post.description}
        </ReactMarkdown>
        {/* Menampilkan poin-poin */}
        {post.points && post.points.length > 0 && (
          <div className="mt-10">
            <h2 className="text-[#111827] text-[22px] font-bold mb-6 font-title_blog">
              Poin-Poin Penting
            </h2>
            <ul className="list-disc pl-5 ">
              {post.points.map((point) => (
                <li key={point.id} className="mb-4 text-[#111827]">
                  <h3 className="text-[#FFD700] text-[18px] font-semibold">
                    {point.pointTitle}
                  </h3>
                  <p className="text-[#374151] text-[15px] md:text-[16px] font-desc mt-2">
                    {point.pointDescription}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default DetailBlog;
