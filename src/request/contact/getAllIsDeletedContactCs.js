import { dummyContactCsData } from "../../pages/home/data/dummyContactCs";

export async function getAllContactCsIsDeleted() {
  try {
    const activeContacts = dummyContactCsData.filter((c) => !c.isDeleted);

    if (activeContacts.length === 0) {
      return { data: [] };
    }

    const PAIR_SIZE = 2; // Menampilkan 2 CS per rotasi
    const totalBatches = Math.ceil(activeContacts.length / PAIR_SIZE);

    // Ambil index batch terakhir dari localStorage
    let lastBatchIndex = parseInt(
      localStorage.getItem("cs_pair_rotation_index"),
      10,
    );

    if (isNaN(lastBatchIndex)) {
      lastBatchIndex = -1;
    }

    // Hitung batch berikutnya (rotasi berulang: 0 -> 1 -> 0 -> 1)
    const nextBatchIndex = (lastBatchIndex + 1) % totalBatches;

    // Simpan index batch baru ke localStorage
    localStorage.setItem("cs_pair_rotation_index", nextBatchIndex.toString());

    // Ambil 2 CS berdasarkan batch index saat ini
    const startIndex = nextBatchIndex * PAIR_SIZE;
    const selectedPair = activeContacts.slice(
      startIndex,
      startIndex + PAIR_SIZE,
    );

    return { data: selectedPair };
  } catch (error) {
    console.error("Error fetching rotated dummy CS data:", error);
    // Fallback: kembalikan 2 CS pertama jika terjadi error
    return { data: dummyContactCsData.slice(0, 2) };
  }
}
