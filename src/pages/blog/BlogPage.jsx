import { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { PulseLoader } from "react-spinners";
import { getAllIsDeletedArticleQuill } from "../../request/artileWithQuill/getAllIsDeletedArticleQuill";
import BlogsCard from "./components/BlogsCard";
import IntroPostBlog from "./components/IntroPostBlog";
import SearchBlog from "./components/SearchBlog";

const BlogPage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async (categoryId = null, searchQuery = "") => {
    setLoading(true);
    try {
      const result = await getAllIsDeletedArticleQuill(categoryId, searchQuery);
      setPosts(result.data || []);
    } catch (error) {
      console.error("Error fetching posts:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Muat daftar awal; state loading sudah true sejak render pertama.
    getAllIsDeletedArticleQuill()
      .then((result) => setPosts(result.data || []))
      .catch((error) => console.error("Error fetching posts:", error))
      .finally(() => setLoading(false));
  }, []);

  const handleCategoryChange = (categoryId) => {
    fetchPosts(categoryId);
  };

  const handleSearch = (searchQuery) => {
    fetchPosts(null, searchQuery);
  };

  return (
    <>
      <Helmet>
        <title>Blog | Edumatrix Indonesia</title>
        <meta
          name="description"
          content="Baca artikel menarik tentang pendidikan, tips belajar, dan informasi lainnya di blog Edumatrix Indonesia."
        />
        <meta
          name="keywords"
          content="blog, artikel, pendidikan, Edumatrix, tips belajar"
        />
        <meta property="og:title" content="Blog | Edumatrix Indonesia" />
        <meta
          property="og:description"
          content="Baca artikel menarik tentang pendidikan, tips belajar, dan informasi lainnya di blog Edumatrix Indonesia."
        />
        <meta property="og:image" content="/images/image-hero-blog-edm.webp" />
        <meta property="og:url" content={window.location.href} />
        <meta property="og:type" content="website" />
        <meta name="twitter:title" content="Blog | Edumatrix Indonesia" />
        <meta
          name="twitter:description"
          content="Baca artikel menarik tentang pendidikan, tips belajar, dan informasi lainnya di blog Edumatrix Indonesia."
        />
        <meta name="twitter:image" content="/images/image-hero-blog-edm.webp" />
        <link rel="canonical" href={window.location.href} />
      </Helmet>
      <div className="bg-[#04397d]">
        <SearchBlog
          selectedTag={handleCategoryChange}
          onSearch={handleSearch}
        />
        {loading ? (
          <div className="flex justify-center items-center min-h-[50vh]">
            <PulseLoader color="#ffffff" size={10} />
          </div>
        ) : posts.length > 0 ? (
          <IntroPostBlog post={posts[0]} />
        ) : (
          <div className="flex flex-col justify-center items-center h-[60vh] text-white space-y-4">
            <img
              loading="eager"
              src="/images/no-article-icon-blog-page.webp"
              alt="Logo atau simbol yang mewakili Edumatrix Indonesia, yang mencerminkan komitmen perusahaan dalam memberikan pendidikan berkualitas dan informasi terkini untuk para siswa dan orang tua."
              className="w-40 h-auto object-contain"
            />
            <p className="text-lg font-semibold">No posts available</p>
          </div>
        )}
        {posts.length > 0 && <BlogsCard posts={posts} />}
      </div>
    </>
  );
};

export default BlogPage;
