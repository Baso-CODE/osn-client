export const dummyContactCsData = [
  {
    id: 1,
    nama_cs: "Kak Ista",
    nomor_hp: "085712217876",
    link_cta: `https://wa.me/6285712217876?text=${encodeURIComponent(
      "Halo Kak Ista (https://olimpiade.edumatrix-indonesia.com/), saya ingin tanya program belajar yang ada di Edumatrix Indonesia. Apa saja jenis program belajar dan pilihan paketnya?\n\n---\n*Katalog Kisah Sukses & Bukti Prestasi Siswa Edumatrix:*\nhttps://wa.me/p/28241850095448237/6285712217876",
    )}`,
    isDeleted: false,
    weight: 2,
    display_order: 2,
  },
  {
    id: 2,
    nama_cs: "Kak Asya",
    nomor_hp: "081215523902",
    link_cta: `https://wa.me/6281215523902?text=${encodeURIComponent(
      "Halo Kak Asya (https://olimpiade.edumatrix-indonesia.com/), saya ingin tanya program belajar yang ada di Edumatrix Indonesia. Apa saja jenis program belajar dan pilihan paketnya?\n\n---\n*Katalog Kisah Sukses & Bukti Prestasi Siswa Edumatrix:*\nhttps://wa.me/p/28340074158942206/6281215523902",
    )}`,
    isDeleted: false,
    weight: 3,
    display_order: 3,
  },
  {
    id: 3,
    nama_cs: "Kak Putri",
    nomor_hp: "085724543040",
    link_cta: `https://wa.me/6285724543040?text=${encodeURIComponent(
      "Halo Kak Putri (https://olimpiade.edumatrix-indonesia.com/), saya ingin tanya program belajar yang ada di Edumatrix Indonesia. Apa saja jenis program belajar dan pilihan paketnya?\n\n---\n*Katalog Kisah Sukses & Bukti Prestasi Siswa Edumatrix:*\nhttps://wa.me/p/28573685462318078/6285724543040",
    )}`,
    isDeleted: false,
    weight: 4,
    display_order: 4,
  },
  {
    id: 4,
    nama_cs: "Kak Nevita",
    nomor_hp: "085815095359",
    link_cta: `https://wa.me/6285815095359?text=${encodeURIComponent(
      "Halo Kak Nevita (https://olimpiade.edumatrix-indonesia.com/), saya ingin tanya program belajar yang ada di Edumatrix Indonesia. Apa saja jenis program belajar dan pilihan paketnya?\n\n---\n*Katalog Kisah Sukses & Bukti Prestasi Siswa Edumatrix:*\nhttps://wa.me/p/25974996128864326/6285815095359",
    )}`,
    isDeleted: false,
    weight: 4,
    display_order: 4,
  },
];

// Fallback jika localStorage error atau array kosong
export const fallbackContact = {
  id: 3,
  nama_cs: "Kak Putri",
  nomor_hp: "085724543040",
  link_cta: `https://wa.me/6285724543040?text=${encodeURIComponent(
    "Halo Kak Putri (https://olimpiade.edumatrix-indonesia.com/), saya ingin tanya program belajar yang ada di Edumatrix Indonesia. Apa saja jenis program belajar dan pilihan paketnya?\n\n---\n*Katalog Kisah Sukses & Bukti Prestasi Siswa Edumatrix:*\nhttps://wa.me/p/28573685462318078/6285724543040",
  )}`,
  isDeleted: false,
  weight: 4,
  display_order: 4,
};
