import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import { useParams } from "react-router-dom";
import LoadingSpinner from "../../../components/LoadingSpinner";
import { getArticleWithQuillBySlugRequest } from "../../../request/artileWithQuill/getArtilceWithQuillRequest";
import { formatDate } from "../../../utils/formatDateClient";
import { imageUrlClient } from "../../../utils/imageUrlClient";
import sanitizeHtml from "../../../utils/sanitizeHtml";
import Breadcrumb from "./BreadCrumb";

import { Helmet } from "react-helmet";
import { FaWhatsapp } from "react-icons/fa";

const DetailBlogArticleWithQuill = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  // Data Customer Service
  const csContacts = [
    {
      name: "Kak Nevita",
      phone: "6285815095359",
      subtitle: "(CS Edumatrix Indonesia)",
    },
    {
      name: "Kak Putri",
      phone: "6285724543040",
      subtitle: "(CS Edumatrix Indonesia)",
    },
    {
      name: "Kak Ista",
      phone: "6285712217876",
      subtitle: "(CS Edumatrix Indonesia)",
    },
    {
      name: "Kak Asyah",
      phone: "6281215523902",
      subtitle: "(CS Edumatrix Indonesia)",
    },
  ];

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const result = await getArticleWithQuillBySlugRequest({ slug });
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

  if (!post) {
    return <div className="text-center mt-10 text-red-500">Post not found</div>;
  }

  return (
    <div className="bg-[#F9FAFB] flex justify-center">
      {/* Helmet for SEO */}
      <Helmet>
        <title>{post.title} | Detail Article - Edumatrix Indonesia</title>
        <meta
          name="description"
          content={
            post.description?.slice(0, 160) ||
            "Artikel tentang pendidikan dan informasi menarik lainnya di Edumatrix."
          }
        />
        <meta
          name="keywords"
          content={`artikel, ${post.tag || "pendidikan"}`}
        />
        <meta property="og:title" content={post.title} />
        <meta
          property="og:description"
          content={post.description?.slice(0, 160)}
        />
        <meta
          property="og:image"
          content={`${imageUrlClient}/article-images/${post.mainImage}`}
        />
        <meta property="og:url" content={window.location.href} />
        <meta property="og:type" content="article" />
        <meta name="twitter:title" content={post.title} />
        <meta
          name="twitter:description"
          content={post.description?.slice(0, 160)}
        />
        <meta
          name="twitter:image"
          content={`${imageUrlClient}/article-images/${post.mainImage}`}
        />
        <link rel="canonical" href={window.location.href} />
      </Helmet>{" "}
      <div className="max-w-[1240px] w-full my-10 px-4">
        <Breadcrumb selectedTag={post.tag} />
        <h3 className="text-[#F59E0B] text-[12px] md:text-[16px] font-title_blog">
          Edumatrix Education
        </h3>
        <h1 className="text-[23px] md:text-[32px] font-bold text-[#111827] font-title_blog mt-2 leading-tight">
          {post.title}
        </h1>
        <div className="flex items-center mt-5">
          <img
            loading="eager"
            src="/images/logo_edm.webp"
            className="w-[35px] rounded-full"
            alt="Logo Edumatrix Indonesia"
          />
          <div className="ml-2">
            <h3 className="font-bold text-[12px] text-[#111827] font-title_blog">
              {post.authorName}
            </h3>
            <h3 className="text-gray-500 text-[10px]">
              {formatDate(post.publishDate)}
            </h3>
          </div>
        </div>
        <img
          loading="eager"
          src={`${imageUrlClient}/articlequill-images/${post.mainImage}`}
          className="rounded-2xl mt-5 mb-5 w-full object-cover max-h-[500px]"
          alt={`Gambar utama artikel ${post.title}`}
        />
        <ReactMarkdown className="leading-normal mb-[5vh] font-desc text-gray-600 text-justify">
          {post.description}
        </ReactMarkdown>
        <div
          className="leading-relaxed font-desc text-[#6B7280] text-justify prose-quill mb-12"
          dangerouslySetInnerHTML={{ __html: sanitizeHtml(post.descriptionQuill) }}
        />

        {/* --- SECTION CTA CUSTOMER SERVICE --- */}
        <div className="mt-12 p-6 md:p-8 bg-white rounded-2xl shadow-sm border border-gray-100 text-center">
          <h2 className="text-xl md:text-2xl font-bold text-[#111827] font-title_blog">
            Butuh Konsultasi Program Belajar?
          </h2>
          <p className="text-gray-500 text-sm md:text-base mt-2 mb-6 max-w-2xl mx-auto">
            Gunakan kesempatan konsultasi gratis hari ini untuk persiapan OSN,
            ujian sekolah, atau program masuk PTN bersama tim ahli kami. Hubungi
            salah satu CS kami di bawah ini:
          </p>

          {/* Looping Buttons CS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {csContacts.map((cs, index) => {
              // Generate custom text untuk WhatsApp chat
              const waText = encodeURIComponent(
                `Halo ${cs.name}, saya ingin berkonsultasi mengenai program belajar di Edumatrix setelah membaca artikel: "${post.title}"`,
              );
              const waUrl = `https://wa.me/${cs.phone}?text=${waText}`;

              return (
                <a
                  key={index}
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center p-4 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-xl transition duration-300 group">
                  <div className="flex items-center gap-2 text-emerald-600 font-bold text-base">
                    <FaWhatsapp
                      className="text-xl group-hover:scale-110 transition duration-300"
                      aria-hidden="true"
                    />
                    <span>{cs.name}</span>
                  </div>
                  <span className="text-xs text-gray-400 mt-1">
                    {cs.subtitle}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
        {/* --- END OF SECTION CTA --- */}
      </div>
    </div>
  );
};

export default DetailBlogArticleWithQuill;
