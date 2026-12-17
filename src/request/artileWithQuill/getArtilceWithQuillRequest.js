import { baseUrlClient } from "../../utils/config";

export async function getArticleWithQuillBySlugRequest({ slug }) {
  try {
    const article = await fetch(`${baseUrlClient}/articlequills/get/${encodeURIComponent(slug)}`);
    const result = await article.json();
    return result;
  } catch (error) {
    console.error("Error fetching:", error);
    throw error;
  }
}
