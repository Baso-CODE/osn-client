/* eslint-disable react/prop-types */
import { useState, useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import Breadcrumb from "./BreadCrumb";
import { getCategoryArticleRequestClient } from "../../../request/article/getAllCategoryArticleRequest";

const SearchBlog = ({ selectedTag, onSearch }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [categories, setCategories] = useState([]);
  const [searchInput, setSearchInput] = useState(""); // State untuk input

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const result = await getCategoryArticleRequestClient();

        const formattedCategories = [
          { id: null, name: "All" }, // Default "All" category
          ...result.data.map((category) => ({
            id: category.id, // Sesuaikan dengan struktur data dari API
            name: category.name,
          })),
        ];
        setCategories(formattedCategories);
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      }
    };

    fetchCategories();
  }, []);

  const handleSearchChange = (e) => {
    setSearchInput(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onSearch(searchInput); // Kirimkan pencarian ke parent
  };

  return (
    <div className="flex items-center justify-center px-3">
      <div className="max-w-[1240px] w-full mt-[15vh]">
        <Breadcrumb selectedTag={categories[activeIndex]?.name || "All"} />
        <div className="flex flex-col items-center">
          <img
            loading="lazy"
            src="/images/hero-blog-edm.webp"
            className="rounded-2xl w-full  md:hidden"
            alt="Edumatrix Indonesia - Bimbingan Belajar Terbaik dengan Fokus pada Persiapan OSN untuk Siswa Berprestasi. Platform Mobile yang Mudah Diakses dan Efisien."
          />

          <img
            loading="lazy"
            src="/images/hero-blog-edm.webp"
            className="rounded-2xl w-full hidden md:block"
            alt="Edumatrix Indonesia - Bimbel Unggulan untuk Olimpiade Sains Nasional (OSN). Menyediakan Program Khusus dengan Materi Berkualitas Tinggi di Platform Web."
          />
          {/* Form untuk Submit */}
          <form
            onSubmit={handleSearchSubmit}
            className="bg-white shadow-lg p-2 md:p-3 rounded-lg mt-[-20px] flex items-center space-x-2 md:w-[50%] w-[80%]">
            <FaSearch className="text-[20px] text-gray-500" />
            <input
              type="text"
              placeholder="Search"
              value={searchInput}
              onChange={handleSearchChange}
              className="outline-none ml-2 w-full font-semibold font-title_blog text-gray-700"
            />
            <button
              type="submit"
              className="bg-[#1E90FF] text-white px-4 py-2 rounded-lg font-title_blog">
              Search
            </button>
          </form>
          <div className="flex flex-wrap gap-[0.45rem] justify-center mt-5">
            {categories.map((category, index) => (
              <button
                key={category.id || index}
                onClick={() => {
                  setActiveIndex(index);
                  selectedTag(category.id); // Kirimkan categoryId ke parent
                }}
                className={`${
                  index === activeIndex
                    ? "bg-[#FFD700] text-[#04397d]"
                    : "bg-transparent text-gray-300 dark:text-gray-100"
                } px-4 py-2 text-sm md:text-base font-title_blog rounded-full border-2 border-[#FFD700] transition-all duration-150 ease-in-out hover:bg-[#1E90FF] hover:text-white`}>
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchBlog;
