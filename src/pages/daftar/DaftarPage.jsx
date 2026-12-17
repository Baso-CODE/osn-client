/* eslint-disable react/prop-types */
import { motion } from "framer-motion";
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";
import { selectContactCsData } from "../../lib/features/contactCsSlice";
import { useAppSelector } from "../../lib/hooks";

const mataPelajaranOptions = [
  "Matematika",
  "Fisika",
  "Kimia",
  "Biologi",
  "Informatika / Komputer",
  "Astronomi",
  "Ekonomi",
  "Kebumian",
  "Geografi",
  "Lingkungan Hidup",
];
const jenjangOptions = ["SD / MI", "SMP / MTs", "SMA / MA / SMK"];
const targetOptions = [
  "Tingkat Kabupaten / Kota (KSN-K)",
  "Tingkat Provinsi (KSN-P)",
  "Tingkat Nasional (KSN)",
  "Olimpiade Internasional (IMO / IPhO / IChO / dll)",
];
const programOptions = [
  "Ultimate Mastery — Private 1:1 (120 menit)",
  "Champion Series — Private 1:1 (90 menit)",
];
const jadwalOptions = [
  "Pagi (07.00 – 09.00)",
  "Siang (10.00 – 12.00)",
  "Sore (14.00 – 16.00)",
  "Sore Akhir (16.00 – 18.00)",
];
const initialForm = {
  namaLengkap: "",
  tempatLahir: "",
  tanggalLahir: "",
  jenisKelamin: "",
  alamat: "",
  namaOrtu: "",
  noHp: "",
  email: "",
  asalSekolah: "",
  kelas: "",
  jenjang: "",
  mataPelajaran: "",
  targetOSN: "",
  programPilihan: "",
  jadwalPilihan: "",
  pengalamanOSN: "",
  catatanTambahan: "",
};

const SectionTitle = ({ icon, title }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 10,
      marginBottom: 20,
    }}>
    <span style={{ fontSize: 20 }}>{icon}</span>
    <h3
      style={{
        fontSize: 14,
        fontWeight: 700,
        letterSpacing: "0.04em",
        color: "#04397d",
        margin: 0,
      }}>
      {title}
    </h3>
    <div
      style={{
        flex: 1,
        height: 1,
        background: "rgba(4,57,125,0.10)",
        marginLeft: 8,
      }}
    />
  </div>
);

const Divider = () => (
  <div
    style={{ height: 1, background: "rgba(4,57,125,0.08)", margin: "24px 0" }}
  />
);

const inputStyle = {
  width: "100%",
  padding: "10px 14px",
  fontSize: 14,
  borderRadius: 12,
  outline: "none",
  color: "#1e3a5f",
  background:
    "linear-gradient(160deg, rgba(255,255,255,0.90) 0%, rgba(255,255,255,0.70) 100%)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  border: "1px solid rgba(4,57,125,0.14)",
  boxShadow: "0 1px 0 rgba(255,255,255,0.90) inset, 0 2px 6px rgba(0,0,0,0.05)",
  transition: "border 0.2s, box-shadow 0.2s",
  boxSizing: "border-box",
};
const inputFocus = {
  border: "1px solid rgba(4,57,125,0.40)",
  boxShadow:
    "0 1px 0 rgba(255,255,255,0.90) inset, 0 0 0 3px rgba(4,57,125,0.08)",
};
const inputBlur = {
  border: "1px solid rgba(4,57,125,0.14)",
  boxShadow: "0 1px 0 rgba(255,255,255,0.90) inset, 0 2px 6px rgba(0,0,0,0.05)",
};
const labelStyle = {
  display: "block",
  fontSize: 12,
  fontWeight: 600,
  color: "rgba(4,57,125,0.75)",
  marginBottom: 6,
  letterSpacing: "0.02em",
};

const Field = ({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  required,
}) => (
  <div>
    <label style={labelStyle}>
      {label} {required && <span style={{ color: "#dc2626" }}>*</span>}
    </label>
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      style={inputStyle}
      onFocus={(e) => Object.assign(e.target.style, inputFocus)}
      onBlur={(e) => Object.assign(e.target.style, inputBlur)}
    />
  </div>
);

const SelectField = ({ label, name, options, value, onChange, required }) => (
  <div>
    <label style={labelStyle}>
      {label} {required && <span style={{ color: "#dc2626" }}>*</span>}
    </label>
    <select
      name={name}
      value={value}
      onChange={onChange}
      style={{
        ...inputStyle,
        appearance: "none",
        cursor: "pointer",
        color: value ? "#1e3a5f" : "rgba(30,58,100,0.45)",
      }}>
      <option value="">-- Pilih --</option>
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  </div>
);

const TextArea = ({ label, name, rows = 2, placeholder, value, onChange }) => (
  <div>
    <label style={labelStyle}>{label}</label>
    <textarea
      name={name}
      rows={rows}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      style={{ ...inputStyle, resize: "none" }}
    />
  </div>
);

const DaftarOSN = () => {
  const contactData = useAppSelector(selectContactCsData);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [waUrl, setWaUrl] = useState("");

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const extractCatalogLink = (linkCta = "") => {
    try {
      const decoded = decodeURIComponent(linkCta.split("text=")[1] || "");
      const match = decoded.match(/https:\/\/wa\.me\/p\/[^\s\n]+/);
      return match ? match[0] : "";
    } catch {
      return "";
    }
  };

  // ── buildWaMessage ────────────────────────────────────────────────────────────
  const buildWaMessage = () => {
    const baseUrl = window.location.origin;
    const catalogLink = extractCatalogLink(contactData?.link_cta);

    return (
      `Halo ${contactData?.nama_cs || "Kak"}, saya ingin mendaftarkan anak saya ke Program Bimbel OSN.\n\n` +
      `*[DATA SISWA]*\n` +
      `Nama Siswa    : ${form.namaLengkap || "-"}\n` +
      `Tgl Lahir     : ${form.tanggalLahir || "-"}\n` +
      `Jenis Kelamin : ${form.jenisKelamin || "-"}\n` +
      `Jenjang       : ${form.jenjang || "-"}\n` +
      `Kelas         : ${form.kelas || "-"}\n` +
      `Asal Sekolah  : ${form.asalSekolah || "-"}\n\n` +
      `*[DATA ORANG TUA]*\n` +
      `Nama Ortu     : ${form.namaOrtu || "-"}\n` +
      `No. WA        : ${form.noHp || "-"}\n\n` +
      `*[PROGRAM OSN]*\n` +
      `Mata Pelajaran: ${form.mataPelajaran || "-"}\n` +
      `Target OSN    : ${form.targetOSN || "-"}\n` +
      `Program       : ${form.programPilihan || "-"}\n` +
      `Jadwal        : ${form.jadwalPilihan || "-"}\n` +
      `Pengalaman OSN: ${form.pengalamanOSN || "-"}\n\n` +
      `${form.catatanTambahan ? `Catatan: ${form.catatanTambahan}\n\n` : ""}` +
      `Mohon informasinya lebih lanjut. Terima kasih!\n` +
      `${baseUrl}/` +
      `${catalogLink ? `\n\n---\n*Katalog Kisah Sukses & Bukti Prestasi Siswa Edumatrix:*\n${catalogLink}` : ""}`
    );
  };

  // ── handleSubmit ──────────────────────────────────────────────────────────────
  const handleSubmit = () => {
    setLoading(true);
    const rawPhone =
      contactData?.nomor_hp?.replace(/\D/g, "") || "6285815095359";
    const phone = rawPhone.startsWith("0")
      ? "62" + rawPhone.slice(1)
      : rawPhone;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(buildWaMessage())}`;
    setWaUrl(url);
    setLoading(false);
    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const isComplete =
    form.namaLengkap &&
    form.tanggalLahir &&
    form.jenisKelamin &&
    form.namaOrtu &&
    form.noHp &&
    form.jenjang &&
    form.mataPelajaran &&
    form.targetOSN &&
    form.programPilihan;

  // ── Success ───────────────────────────────────────────────────────────────────
  if (submitted) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px 16px",
          marginTop: "2rem",
          background: "linear-gradient(160deg, #f8faff 0%, #eef3fc 100%)",
        }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.34, 1.2, 0.64, 1] }}
          style={{
            maxWidth: 480,
            width: "100%",
            textAlign: "center",
            position: "relative",
            borderRadius: 24,
            overflow: "hidden",
            padding: 40,
            background:
              "linear-gradient(160deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.75) 100%)",
            backdropFilter: "blur(32px) saturate(160%)",
            WebkitBackdropFilter: "blur(32px) saturate(160%)",
            border: "1px solid rgba(4,57,125,0.14)",
            boxShadow: [
              "0 1px 0 rgba(255,255,255,0.95) inset",
              "0 20px 60px rgba(4,57,125,0.14)",
              "0 4px 16px rgba(0,0,0,0.08)",
            ].join(", "),
          }}>
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0,
              left: "5%",
              right: "5%",
              height: "1px",
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.90) 50%, transparent)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              margin: "0 auto 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background:
                "linear-gradient(135deg, rgba(4,57,125,0.90), rgba(2,34,90,0.85))",
              border: "1px solid rgba(255,255,255,0.25)",
              boxShadow:
                "0 1px 0 rgba(255,255,255,0.25) inset, 0 6px 24px rgba(4,57,125,0.35)",
            }}>
            <svg
              width="32"
              height="32"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24">
              <path d="M20 6L9 17l-5-5" />
            </svg>
          </div>
          <h2
            className="font-title"
            style={{
              fontSize: 24,
              fontWeight: 800,
              color: "#0f3a7a",
              marginBottom: 8,
            }}>
            Pendaftaran Terkirim!
          </h2>
          <p
            className="font-desc"
            style={{
              fontSize: 14,
              color: "rgba(30,58,100,0.70)",
              lineHeight: 1.7,
              marginBottom: 6,
            }}>
            WhatsApp sudah terbuka dengan pesan terisi otomatis.
          </p>
          <p
            className="font-desc"
            style={{
              fontSize: 13,
              color: "rgba(30,58,100,0.55)",
              marginBottom: 28,
            }}>
            Tim CS kami akan segera merespons dalam 1×24 jam.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                padding: "12px 24px",
                borderRadius: "999px",
                fontSize: 14,
                fontWeight: 700,
                color: "white",
                textDecoration: "none",
                background:
                  "linear-gradient(135deg, rgba(34,197,94,0.92), rgba(22,163,74,0.88))",
                border: "1px solid rgba(255,255,255,0.25)",
                boxShadow:
                  "0 1px 0 rgba(255,255,255,0.40) inset, 0 4px 16px rgba(34,197,94,0.45)",
              }}>
              <FaWhatsapp style={{ fontSize: 18 }} /> Buka WhatsApp
            </a>
            <Link
              to="/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "10px 24px",
                borderRadius: "999px",
                fontSize: 14,
                fontWeight: 600,
                color: "rgba(4,57,125,0.75)",
                textDecoration: "none",
                background: "rgba(4,57,125,0.07)",
                border: "1px solid rgba(4,57,125,0.14)",
              }}>
              Kembali ke Beranda
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  // ── Form ──────────────────────────────────────────────────────────────────────
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(160deg, #f8faff 0%, #eef3fc 100%)",
        position: "relative",
        overflow: "hidden",
      }}>
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-15%",
          left: "-8%",
          width: "50%",
          height: "70%",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse, rgba(4,57,125,0.07) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-15%",
          right: "-8%",
          width: "45%",
          height: "55%",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse, rgba(250,174,23,0.07) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* ── Hero ── */}
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          padding: "250px 16px 48px",
          paddingTop: "9rem",
          background:
            "linear-gradient(135deg, rgba(3,39,107,0.96) 0%, rgba(1,47,138,0.94) 50%, rgba(4,57,125,0.96) 100%)",
        }}>
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "-30%",
            left: "-10%",
            width: "60%",
            height: "100%",
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse, rgba(100,160,255,0.12) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "1px",
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.50) 30%, rgba(255,255,255,0.65) 50%, rgba(255,255,255,0.50) 70%, transparent)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            maxWidth: 700,
            margin: "0 auto",
            textAlign: "center",
            position: "relative",
            zIndex: 2,
          }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "5px 18px",
              borderRadius: "999px",
              marginBottom: 16,
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.06em",
              color: "rgba(255,255,255,0.80)",
              background: "rgba(255,255,255,0.10)",
              border: "1px solid rgba(255,255,255,0.20)",
              boxShadow: "0 1px 0 rgba(255,255,255,0.18) inset",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
            }}>
            🏆 PROGRAM OSN
          </span>
          <h1
            className="font-title"
            style={{
              fontSize: "clamp(24px, 4vw, 40px)",
              fontWeight: 800,
              color: "white",
              marginBottom: 12,
              lineHeight: 1.2,
              textShadow: "0 2px 12px rgba(0,0,0,0.25)",
            }}>
            Formulir Pendaftaran Bimbel OSN
          </h1>
          <p
            className="font-desc"
            style={{
              fontSize: 15,
              color: "rgba(255,255,255,0.72)",
              lineHeight: 1.7,
              maxWidth: 520,
              margin: "0 auto",
            }}>
            Isi data di bawah dengan lengkap. Tim CS kami akan langsung
            menghubungi via WhatsApp untuk konfirmasi dan penjelasan program.
          </p>
        </div>
      </div>

      {/* ── Form Card ── */}
      <div
        style={{
          maxWidth: 760,
          margin: "-24px auto 0",
          padding: "0 16px 80px",
        }}>
        <div
          style={{
            position: "relative",
            borderRadius: 24,
            overflow: "hidden",
            padding: "32px 28px",
            background:
              "linear-gradient(160deg, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0.80) 100%)",
            backdropFilter: "blur(32px) saturate(160%)",
            WebkitBackdropFilter: "blur(32px) saturate(160%)",
            border: "1px solid rgba(255,255,255,0.60)",
            boxShadow: [
              "0 1px 0 rgba(255,255,255,0.95) inset",
              "0 -1px 0 rgba(4,57,125,0.06) inset",
              "0 20px 60px rgba(4,57,125,0.12)",
              "0 4px 16px rgba(0,0,0,0.08)",
            ].join(", "),
          }}>
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0,
              left: "4%",
              right: "4%",
              height: "1px",
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.90) 35%, rgba(255,255,255,1) 50%, rgba(255,255,255,0.90) 65%, transparent)",
              pointerEvents: "none",
              zIndex: 3,
            }}
          />

          {/* Seksi 1 */}
          <SectionTitle icon="👤" title="DATA SISWA" />
          <div style={{ display: "grid", gap: 14, marginBottom: 14 }}>
            <Field
              label="Nama Lengkap Siswa"
              name="namaLengkap"
              placeholder="Masukkan nama lengkap"
              value={form.namaLengkap}
              onChange={handleChange}
              required
            />
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 14,
              marginBottom: 14,
            }}>
            <Field
              label="Tempat Lahir"
              name="tempatLahir"
              placeholder="Contoh: Jakarta"
              value={form.tempatLahir}
              onChange={handleChange}
            />
            <Field
              label="Tanggal Lahir"
              name="tanggalLahir"
              type="date"
              value={form.tanggalLahir}
              onChange={handleChange}
              required
            />
          </div>

          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>
              Jenis Kelamin <span style={{ color: "#dc2626" }}>*</span>
            </label>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {["Laki-laki", "Perempuan"].map((jk) => (
                <label
                  key={jk}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "8px 18px",
                    borderRadius: "999px",
                    cursor: "pointer",
                    fontSize: 14,
                    fontWeight: 500,
                    transition: "all 0.2s",
                    color:
                      form.jenisKelamin === jk
                        ? "white"
                        : "rgba(4,57,125,0.70)",
                    background:
                      form.jenisKelamin === jk
                        ? "linear-gradient(135deg, rgba(4,57,125,0.90), rgba(2,34,90,0.85))"
                        : "rgba(4,57,125,0.07)",
                    border:
                      form.jenisKelamin === jk
                        ? "1px solid rgba(255,255,255,0.25)"
                        : "1px solid rgba(4,57,125,0.14)",
                    boxShadow:
                      form.jenisKelamin === jk
                        ? "0 1px 0 rgba(255,255,255,0.25) inset, 0 3px 10px rgba(4,57,125,0.28)"
                        : "0 1px 0 rgba(255,255,255,0.80) inset",
                  }}>
                  <input
                    type="radio"
                    name="jenisKelamin"
                    value={jk}
                    checked={form.jenisKelamin === jk}
                    onChange={handleChange}
                    style={{ display: "none" }}
                  />
                  {jk === "Laki-laki" ? "👦" : "👧"} {jk}
                </label>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: 14 }}>
            <TextArea
              label="Alamat Rumah"
              name="alamat"
              placeholder="Jl. Contoh No. 1, Kelurahan, Kecamatan, Kota"
              value={form.alamat}
              onChange={handleChange}
            />
          </div>

          <Divider />

          {/* Seksi 2 */}
          <SectionTitle icon="👨‍👩‍👦" title="DATA ORANG TUA / WALI" />
          <div style={{ display: "grid", gap: 14, marginBottom: 14 }}>
            <Field
              label="Nama Orang Tua / Wali"
              name="namaOrtu"
              placeholder="Nama lengkap orang tua/wali"
              value={form.namaOrtu}
              onChange={handleChange}
              required
            />
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 14,
            }}>
            <Field
              label="No. WhatsApp Aktif"
              name="noHp"
              type="tel"
              placeholder="08xx-xxxx-xxxx"
              value={form.noHp}
              onChange={handleChange}
              required
            />
            <Field
              label="Email (opsional)"
              name="email"
              type="email"
              placeholder="contoh@email.com"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <Divider />

          {/* Seksi 3 */}
          <SectionTitle icon="🏫" title="INFORMASI SEKOLAH" />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 14,
            }}>
            <Field
              label="Asal Sekolah"
              name="asalSekolah"
              placeholder="Nama sekolah saat ini"
              value={form.asalSekolah}
              onChange={handleChange}
            />
            <Field
              label="Kelas Saat Ini"
              name="kelas"
              placeholder="Contoh: Kelas 8"
              value={form.kelas}
              onChange={handleChange}
            />
            <SelectField
              label="Jenjang"
              name="jenjang"
              options={jenjangOptions}
              value={form.jenjang}
              onChange={handleChange}
              required
            />
          </div>

          <Divider />

          {/* Seksi 4 */}
          <SectionTitle icon="🏆" title="PROGRAM OSN" />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 14,
              marginBottom: 14,
            }}>
            <SelectField
              label="Mata Pelajaran OSN"
              name="mataPelajaran"
              options={mataPelajaranOptions}
              value={form.mataPelajaran}
              onChange={handleChange}
              required
            />
            <SelectField
              label="Target OSN"
              name="targetOSN"
              options={targetOptions}
              value={form.targetOSN}
              onChange={handleChange}
              required
            />
            <SelectField
              label="Program yang Dipilih"
              name="programPilihan"
              options={programOptions}
              value={form.programPilihan}
              onChange={handleChange}
              required
            />
            <SelectField
              label="Preferensi Jadwal"
              name="jadwalPilihan"
              options={jadwalOptions}
              value={form.jadwalPilihan}
              onChange={handleChange}
            />
          </div>

          <div style={{ marginBottom: 14 }}>
            <TextArea
              label="Pengalaman OSN Sebelumnya"
              name="pengalamanOSN"
              placeholder="Contoh: Juara 2 OSN Matematika tingkat kota 2023, belum pernah ikut OSN, dll."
              value={form.pengalamanOSN}
              onChange={handleChange}
            />
          </div>
          <div style={{ marginBottom: 28 }}>
            <TextArea
              label="Catatan Tambahan"
              name="catatanTambahan"
              rows={3}
              placeholder="Kebutuhan khusus, pertanyaan, atau harapan dari program..."
              value={form.catatanTambahan}
              onChange={handleChange}
            />
          </div>

          {/* WA banner */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 14,
              padding: "14px 16px",
              borderRadius: 14,
              marginBottom: 20,
              background:
                "linear-gradient(160deg, rgba(34,197,94,0.08) 0%, rgba(34,197,94,0.04) 100%)",
              border: "1px solid rgba(34,197,94,0.20)",
              boxShadow: "0 1px 0 rgba(255,255,255,0.80) inset",
            }}>
            <FaWhatsapp
              style={{
                fontSize: 22,
                color: "#16a34a",
                flexShrink: 0,
                marginTop: 1,
              }}
            />
            <p
              className="font-desc"
              style={{
                fontSize: 13,
                color: "rgba(22,101,52,0.80)",
                lineHeight: 1.6,
                margin: 0,
              }}>
              Setelah submit, WhatsApp akan terbuka otomatis dengan data yang
              sudah terisi. CS kami akan langsung membalas untuk konfirmasi
              jadwal dan program.
            </p>
          </div>

          {/* Submit */}
          <motion.button
            onClick={handleSubmit}
            disabled={!isComplete || loading}
            whileHover={isComplete && !loading ? { scale: 1.01, y: -1 } : {}}
            whileTap={isComplete && !loading ? { scale: 0.98 } : {}}
            style={{
              width: "100%",
              padding: "14px 24px",
              borderRadius: "999px",
              fontSize: 15,
              fontWeight: 700,
              cursor: isComplete && !loading ? "pointer" : "not-allowed",
              border: "none",
              outline: "none",
              overflow: "hidden",
              position: "relative",
              color: "white",
              background:
                isComplete && !loading
                  ? "linear-gradient(135deg, rgba(4,57,125,0.95) 0%, rgba(2,34,90,0.90) 100%)"
                  : "rgba(4,57,125,0.25)",
              boxShadow:
                isComplete && !loading
                  ? "0 1px 0 rgba(255,255,255,0.25) inset, 0 -1px 0 rgba(0,0,0,0.20) inset, 0 6px 28px rgba(4,57,125,0.45), 0 2px 8px rgba(0,0,0,0.18)"
                  : "none",
              transition: "background 0.3s ease, box-shadow 0.3s ease",
            }}>
            {isComplete && !loading && (
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 0,
                  left: "6%",
                  right: "6%",
                  height: "50%",
                  borderRadius: "999px 999px 60% 60%",
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.22) 0%, transparent 100%)",
                  pointerEvents: "none",
                }}
              />
            )}
            <span
              style={{
                position: "relative",
                zIndex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}>
              {loading ? (
                <>
                  <svg
                    className="animate-spin"
                    width="18"
                    height="18"
                    fill="none"
                    viewBox="0 0 24 24">
                    <circle
                      opacity="0.25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="white"
                      strokeWidth="4"
                    />
                    <path
                      opacity="0.75"
                      fill="white"
                      d="M4 12a8 8 0 018-8v8H4z"
                    />
                  </svg>
                  Memproses...
                </>
              ) : (
                <>
                  <FaWhatsapp style={{ fontSize: 18 }} /> Daftar & Hubungi CS
                  via WhatsApp
                </>
              )}
            </span>
          </motion.button>

          <p
            style={{
              textAlign: "center",
              fontSize: 11,
              color: "rgba(30,58,100,0.45)",
              marginTop: 12,
            }}>
            Data kamu aman dan hanya digunakan untuk keperluan pendaftaran.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DaftarOSN;
