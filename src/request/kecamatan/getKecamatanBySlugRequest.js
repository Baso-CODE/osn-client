import { baseUrlWilayah } from "../../utils/config";

export async function getKecamatanBySlug(slug) {
  try {
    if (typeof slug !== "string" || !slug.trim()) {
      throw new Error("Slug kecamatan wajib diisi");
    }

    const response = await fetch(
      `${baseUrlWilayah}/kecamatans/slug/${encodeURIComponent(slug.trim())}`,
      {
        method: "GET",
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(10000),
      },
    );

    const contentType = response.headers.get("content-type") || "";
    if (!contentType.toLowerCase().includes("application/json")) {
      throw new Error(`Respons API bukan JSON (HTTP ${response.status})`);
    }

    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.message || "Gagal mengambil data kecamatan");
    }

    if (!result.data || !Array.isArray(result.data.kelurahans)) {
      throw new Error("Format data kecamatan tidak valid");
    }

    return result;
  } catch (error) {
    console.error("getKecamatanBySlug error:", error);
    throw error;
  }
}
