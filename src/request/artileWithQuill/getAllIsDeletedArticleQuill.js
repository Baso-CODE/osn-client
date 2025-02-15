import { baseUrlClient } from "../../utils/config";

export const getAllIsDeletedArticleQuill = async (
  categoryId = null,
  searchQuery = ""
) => {
  const params = new URLSearchParams();
  if (categoryId) params.append("categoryId", categoryId);
  if (searchQuery) params.append("searchQuery", searchQuery);

  const response = await fetch(
    `${baseUrlClient}/articlequills/isDeleted/all?${params.toString()}`
  );
  if (!response.ok) throw new Error("Failed to fetch articles");
  return response.json();
};
