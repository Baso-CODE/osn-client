import { baseUrlClient } from "../../utils/config";

export async function getAllIsDeletedArticle() {
  try {
    const article = await fetch(`${baseUrlClient}/articles/isDeleted/all`);
    const result = await article.json();
    return result;
  } catch (error) {
    console.error("Error fetching:", error);
    throw error;
  }
}
