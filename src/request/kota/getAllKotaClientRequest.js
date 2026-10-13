import { baseUrlWilayah } from "../../utils/config";

export async function getAllKotaClient() {
  try {
    const response = await fetch(`${baseUrlWilayah}/kotas/all/client`, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(10000),
    });

    const contentType = response.headers.get("content-type") || "";
    if (!contentType.toLowerCase().includes("application/json")) {
      throw new Error(`Respons API bukan JSON (HTTP ${response.status})`);
    }

    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.message || "Gagal mengambil daftar kota");
    }

    if (!Array.isArray(result.data)) {
      throw new Error("Format daftar kota tidak valid");
    }

    return result;
  } catch (error) {
    console.error("getAllKotaClient error:", error);
    throw error;
  }
}
