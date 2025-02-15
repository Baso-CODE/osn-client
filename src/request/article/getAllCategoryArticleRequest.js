import { baseUrlClient } from "../../utils/config";

export async function getCategoryArticleRequestClient() {
  try {
    const article = await fetch(`${baseUrlClient}/category-article/all`);
    const result = await article.json();
    return result;
  } catch (error) {
    console.error("Error fetching:", error);
    throw error;
  }
}
