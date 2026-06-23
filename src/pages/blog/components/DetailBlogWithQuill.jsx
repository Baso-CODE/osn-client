import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import { useParams } from "react-router-dom";
import LoadingSpinner from "../../../components/LoadingSpinner";
import { getArticleWithQuillBySlugRequest } from "../../../request/artileWithQuill/getArtilceWithQuillRequest";
import { formatDate } from "../../../utils/formatDateClient";
import { imageUrlClient } from "../../../utils/imageUrlClient";
import Breadcrumb from "./BreadCrumb";

import { Helmet } from "react-helmet";
import rehypeRaw from "rehype-raw";

const DetailBlogArticleWithQuill = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  console.log("ini adalah post", post);

  const [loading, setLoading] = useState(true);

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
      {/* Ganti warna biru dengan yang lebih lembut */}
      <div className="max-w-[1240px] w-full my-10 px-4">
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
          src={`${imageUrlClient}/articlequill-images/${post.mainImage}`}
          className="rounded-2xl mt-5 mb-5 w-full"
          alt={`Gambar utama artikel Edumatrix Indonesia berjudul "${post.title}", yang membahas topik pendidikan inovatif, tips belajar efektif, dan les privat terbaik untuk persiapan OSN, dengan pendekatan modern untuk membantu siswa mencapai prestasi luar biasa`}
        />
        <ReactMarkdown className="leading-normal mb-[5vh] font-desc text-gray-600">
          {post.description}
        </ReactMarkdown>
        <ReactMarkdown
          className="leading-relaxed font-desc text-[#6B7280] text-justify"
          rehypePlugins={[rehypeRaw]}
          components={{
            h2: ({ children }) => (
              <h2 className="text-lg md:text-xl font-bold font-title_blog text-gray-800 mt-10 md:mt-12 mb-4 tracking-wide border-b pb-2 clear-both block">
                {children}
              </h2>
            ),
            h3: ({ children }) => (
              <h3 className="text-base md:text-lg font-semibold font-title_blog text-gray-700 mt-8 md:mt-10 mb-3 clear-both block">
                {children}
              </h3>
            ),
            p: ({ children }) => (
              <p className="text-sm md:text-[16px] text-gray-600 font-desc leading-relaxed mb-5">
                {children}
              </p>
            ),
            ul: ({ children }) => (
              <ul className="list-disc pl-6 mb-5 space-y-2 text-gray-600 font-desc mt-1">
                {children}
              </ul>
            ),
            ol: ({ children }) => (
              <ol className="list-decimal pl-6 mb-5 space-y-2 text-gray-600 font-desc mt-2">
                {children}
              </ol>
            ),
            li: ({ children }) => (
              <li className="text-gray-700 font-desc leading-relaxed">
                {children}
              </li>
            ),
            a: ({ href, children }) => (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F59E0B] hover:text-[#D97706] underline font-medium transition-colors">
                {children}
              </a>
            ),
            blockquote: ({ children }) => (
              <blockquote className="border-l-4 border-[#F59E0B] pl-4 italic text-gray-500 my-6 bg-amber-50/50 py-3 pr-3 rounded-r-lg font-desc">
                {children}
              </blockquote>
            ),
            strong: ({ children }) => (
              <strong className="font-bold text-gray-900">{children}</strong>
            ),
            img: ({ src, alt }) => (
              <img
                src={src}
                alt={alt || "Gambar artikel Edumatrix"}
                className="rounded-xl my-6 max-w-full h-auto mx-auto shadow-sm"
              />
            ),
          }}>
          {post.descriptionQuill}
        </ReactMarkdown>
      </div>
    </div>
  );
};

export default DetailBlogArticleWithQuill;
