import { baseUrlGambarWilayah, baseUrlWilayah } from "../../utils/config";

export async function getImageKotaBySlug(slug) {
  try {
    if (typeof slug !== "string" || !slug.trim()) {
      throw new Error("Slug kota wajib diisi");
    }

    const response = await fetch(
      `${baseUrlWilayah}/kotas/slug/${encodeURIComponent(slug.trim())}`,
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
      throw new Error(result.message || "Gagal mengambil foto kota");
    }

    if (!result.data || typeof result.data.foto_kota !== "string") {
      throw new Error("Foto kota tidak tersedia");
    }

    const fotoKota = result.data.foto_kota.trim();
    if (!fotoKota) {
      throw new Error("Foto kota tidak tersedia");
    }

    return {
      ...result,
      data: {
        ...result.data,
        foto_kota: new URL(fotoKota, `${baseUrlGambarWilayah}/`).href,
      },
    };
  } catch (error) {
    console.error("getImageKotaBySlug error:", error);
    throw error;
  }
}
