import { baseUrlClient } from "../../utils/config";

export async function getArticleBySlug({ slug }) {
  try {
    const article = await fetch(`${baseUrlClient}/articles/get/${encodeURIComponent(slug)}`);
    const result = await article.json();
    return result;
  } catch (error) {
    console.error("Error fetching:", error);
    throw error;
  }
}
