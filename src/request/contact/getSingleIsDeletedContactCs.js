import {
  dummyContactCsData,
  fallbackContact,
} from "../../pages/home/data/dummyContactCs";

export async function getSingleContactCsIsDeleted() {
  try {
    const activeContacts = dummyContactCsData.filter(
      (contact) => !contact.isDeleted,
    );

    if (activeContacts.length === 0) {
      return { data: fallbackContact };
    }

    // Ambil urutan terakhir dari localStorage
    let lastIndex = parseInt(localStorage.getItem("cs_rotation_index"), 10);

    // Jika belum ada di localStorage (kunjungan pertama) atau NaN, set ke -1
    if (isNaN(lastIndex)) {
      lastIndex = -1;
    }

    // Hitung index selanjutnya
    let nextIndex = lastIndex + 1;

    // Reset index ke 0 jika sudah mencapai batas akhir array
    if (nextIndex >= activeContacts.length) {
      nextIndex = 0;
    }

    // Simpan index baru ke localStorage untuk rotasi berikutnya
    localStorage.setItem("cs_rotation_index", nextIndex);

    const selectedContact = activeContacts[nextIndex];

    // Kembalikan dalam format object { data: ... } agar cocok dengan "return response.data" di Redux Thunk
    return { data: selectedContact };
  } catch (error) {
    console.error("Error fetching dummy contact:", error);
    return { data: fallbackContact };
  }
}
