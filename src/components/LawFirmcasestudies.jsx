import React, { useState } from "react";

const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&family=Oswald:wght@300;400;500;600;700&display=swap');
    @keyframes fadeSlideUp {
      from { opacity: 0; transform: translateY(10px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-slide { animation: fadeSlideUp 0.35s ease forwards; }
    .card-top-line::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 2px;
      background: linear-gradient(90deg, transparent, rgba(200,200,200,0.35), transparent);
      opacity: 0;
      transition: opacity 0.35s;
    }
    .card-top-line:hover::before,
    .card-top-line.is-active::before { opacity: 1; }
  `}</style>
);

const cases = [
  {
    id: 1,
    category: "Perdata",
    title: "Sengketa Kepemilikan Tanah Warisan",
    subtitle: "Klien berhasil merebut kembali hak atas tanah seluas 2 ha yang diklaim pihak ketiga selama 11 tahun.",
    outcome: "Menang",
    year: "2023",
    stats: [
      { label: "Nilai Aset", value: "Rp 4,2 M" },
      { label: "Durasi Sidang", value: "14 Bln" },
      { label: "Tingkat Banding", value: "MA" },
    ],
    challenge:
      "Klien menghadapi klaim kepemilikan dari pihak ketiga yang didukung dokumen palsu. Proses pewarisan selama dua generasi memperumit pembuktian rantai kepemilikan yang sah.",
    strategy:
      "Kami menelusuri riwayat dokumen pertanahan sejak era kolonial, berkoordinasi dengan BPN, serta menghadirkan saksi ahli forensik dokumen untuk membantah keaslian sertifikat lawan.",
    result:
      "Majelis Hakim Mahkamah Agung memutuskan seluruh klaim lawan tidak berdasar. Tanah dikembalikan kepada klien beserta ganti rugi biaya perkara.",
    quote: "KSM & Co. tidak hanya melawan di pengadilan, tapi benar-benar memahami sejarah keluarga kami.",
    quoteAuthor: "Klien, Kabupaten Bogor",
    complexity: 90,
  },
  {
    id: 2,
    category: "Pidana",
    title: "Pembelaan Kasus Penipuan Bisnis",
    subtitle: "Klien dibebaskan dari dakwaan penipuan senilai Rp 1,8 M dengan putusan bebas murni.",
    outcome: "Menang",
    year: "2024",
    stats: [
      { label: "Nilai Perkara", value: "Rp 1,8 M" },
      { label: "Durasi Proses", value: "9 Bln" },
      { label: "Putusan", value: "Bebas Murni" },
    ],
    challenge:
      "Klien didakwa melakukan penipuan dalam transaksi bisnis berdasarkan penafsiran kontrak yang keliru. Reputasi dan kebebasan klien terancam.",
    strategy:
      "Tim kami menganalisis seluruh klausul perjanjian, membuktikan bahwa klien bertindak dalam itikad baik, dan menghadirkan ahli hukum perjanjian untuk menegaskan tidak ada unsur pidana.",
    result:
      "Hakim memutus bebas murni karena unsur pidana tidak terbukti. Nama baik klien dipulihkan secara penuh.",
    quote: "Mereka menyelamatkan reputasi dan kebebasan saya ketika semua terasa gelap.",
    quoteAuthor: "Klien Korporat, Bogor",
    complexity: 80,
  },
  {
    id: 3,
    category: "Ketenagakerjaan",
    title: "PHK Sepihak & Pesangon Tidak Dibayar",
    subtitle: "17 karyawan mendapatkan seluruh hak pesangon dan kompensasi setelah PHK massal ilegal.",
    outcome: "Mediasi",
    year: "2024",
    stats: [
      { label: "Jumlah Klien", value: "17 Org" },
      { label: "Total Pesangon", value: "Rp 680 Jt" },
      { label: "Durasi Mediasi", value: "5 Bln" },
    ],
    challenge:
      "Perusahaan melakukan PHK massal tanpa prosedur sesuai UU Cipta Kerja, menolak membayar pesangon, dan mengintimidasi karyawan untuk menandatangani surat pengunduran diri.",
    strategy:
      "Kami mewakili 17 karyawan secara kolektif, melaporkan ke Disnaker, dan mengajukan mediasi resmi. Bukti intimidasi dikumpulkan sebagai tekanan negosiasi.",
    result:
      "Perusahaan sepakat membayar 100% hak pesangon beserta uang penghargaan masa kerja di luar sidang dalam tempo 30 hari.",
    quote: "Kami tidak menyangka bisa mendapatkan hak kami kembali. KSM & Co. berjuang untuk kami.",
    quoteAuthor: "Perwakilan Karyawan",
    complexity: 65,
  },
  {
    id: 4,
    category: "Korporat",
    title: "Restrukturisasi Perjanjian Kemitraan",
    subtitle: "Menyusun ulang akta joint venture untuk melindungi kepentingan klien dari potensi sengketa.",
    outcome: "Selesai",
    year: "2023",
    stats: [
      { label: "Nilai Investasi", value: "Rp 12 M" },
      { label: "Klausul Disusun", value: "48 Pasal" },
      { label: "Durasi Konsultasi", value: "3 Bln" },
    ],
    challenge:
      "Klien memiliki perjanjian kemitraan lama yang tidak mengatur hak keluar, pembagian keuntungan, dan resolusi sengketa secara jelas.",
    strategy:
      "Tim kami melakukan due diligence menyeluruh, mengidentifikasi celah hukum, dan merancang ulang akta perjanjian dengan klausul perlindungan komprehensif.",
    result:
      "Akta baru ditandatangani oleh seluruh pihak. Klien kini memiliki perlindungan hukum penuh atas investasinya senilai Rp 12 miliar.",
    quote: "Investasi kami kini benar-benar terlindungi. Sangat profesional dan detail.",
    quoteAuthor: "Direktur Perusahaan, Bogor",
    complexity: 55,
  },
];

const categories = ["Semua", "Perdata", "Pidana", "Ketenagakerjaan", "Korporat"];

const CheckIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const ArrowIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

/* ─── Outcome Badge ─────────────────────────────────────────── */
const OutcomeBadge = ({ outcome }) => {
  const isWin = outcome === "Menang";
  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] px-3 py-1 rounded-full border",
        isWin
          ? "bg-white/[0.08] text-[#c8c8c8] border-white/[0.15]"
          : "bg-white/[0.05] text-[#a0a0a0] border-white/[0.10]",
      ].join(" ")}
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      {isWin && <CheckIcon />}
      {outcome}
    </span>
  );
};

/* ─── Case Card ─────────────────────────────────────────────── */
const CaseCard = ({ c, isActive, onClick }) => (
  <div
    onClick={onClick}
    className={[
      "card-top-line relative overflow-hidden rounded-2xl border cursor-pointer p-6 sm:p-8",
      "transition-all duration-300",
      isActive
        ? "bg-white/[0.07] border-white/[0.22] -translate-y-1 is-active"
        : "bg-white/[0.03] border-white/[0.08] hover:bg-white/[0.06] hover:border-white/[0.18] hover:-translate-y-1",
    ].join(" ")}
    style={{ fontFamily: "'Montserrat', sans-serif" }}
  >
    {/* Top row */}
    <div className="flex items-center justify-between mb-5 gap-2 flex-wrap">
      <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.15em] px-2.5 py-1 rounded bg-white/[0.06] text-[#888] border border-white/[0.08]">
        {c.category}
      </span>
      <div className="flex items-center gap-2.5">
        <span className="text-xs text-gray-600">{c.year}</span>
        <OutcomeBadge outcome={c.outcome} />
      </div>
    </div>

    {/* Title */}
    <h3
      className="text-lg sm:text-xl font-extrabold text-white mb-2.5 leading-snug"
      style={{ fontFamily: "'Oswald', sans-serif", letterSpacing: "0.01em" }}
    >
      {c.title}
    </h3>
    <p className="text-gray-400 text-sm leading-relaxed mb-6">{c.subtitle}</p>

    {/* Stats */}
    <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-6">
      {c.stats.map((s) => (
        <div
          key={s.label}
          className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-3 sm:p-4 text-center"
        >
          <p
            className="text-gray-200 font-bold text-sm sm:text-base mb-0.5"
            style={{ fontFamily: "'Oswald', sans-serif" }}
          >
            {s.value}
          </p>
          <p className="text-gray-600 text-[10px] uppercase tracking-wider">{s.label}</p>
        </div>
      ))}
    </div>

    {/* Complexity bar */}
    <div className="flex items-center gap-3 mb-5">
      <span className="text-[10px] text-gray-600 uppercase tracking-wider shrink-0 w-20">
        Kompleksitas
      </span>
      <div className="flex-1 h-1 bg-white/[0.08] rounded-full overflow-hidden">
        <div
          className="h-full bg-white/40 rounded-full transition-all duration-500"
          style={{ width: `${c.complexity}%` }}
        />
      </div>
      <span className="text-xs text-gray-500 w-8 text-right">{c.complexity}%</span>
    </div>

    {/* CTA text */}
    <div className="flex items-center gap-1.5 text-gray-500 hover:text-gray-300 transition-colors text-[10px] uppercase tracking-widest font-semibold">
      <span>{isActive ? "Tutup Detail" : "Lihat Detail"}</span>
      <ArrowIcon />
    </div>
  </div>
);

/* ─── Detail Panel ──────────────────────────────────────────── */
const DetailPanel = ({ c, onClose }) => (
  <div className="animate-fade-slide bg-white/[0.04] border border-white/[0.10] rounded-2xl p-6 sm:p-8 lg:p-10">
    {/* Header */}
    <div className="flex items-start justify-between gap-4 mb-8">
      <div>
        <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.15em] px-2.5 py-1 rounded bg-white/[0.06] text-[#888] border border-white/[0.08] mb-3">
          {c.category}
        </span>
        <h3
          className="text-2xl sm:text-3xl font-extrabold text-white leading-tight"
          style={{ fontFamily: "'Oswald', sans-serif", letterSpacing: "0.01em" }}
        >
          {c.title}
        </h3>
      </div>
      <button
        onClick={onClose}
        className="shrink-0 bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] hover:border-white/[0.22] text-gray-400 hover:text-gray-200 text-[10px] font-semibold uppercase tracking-[0.1em] px-4 py-2 rounded-full transition-all duration-200 cursor-pointer"
        style={{ fontFamily: "'Montserrat', sans-serif" }}
      >
        Tutup
      </button>
    </div>

    {/* 3-col detail */}
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
      {[
        { label: "Tantangan", text: c.challenge },
        { label: "Strategi",  text: c.strategy },
        { label: "Hasil",     text: c.result },
      ].map((item) => (
        <div key={item.label}>
          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-semibold mb-3"
            style={{ fontFamily: "'Montserrat', sans-serif" }}>
            {item.label}
          </p>
          <p className="text-gray-300 text-sm leading-relaxed">{item.text}</p>
        </div>
      ))}
    </div>

    {/* Divider */}
    <div className="w-full h-px bg-white/10 mb-8" />

    {/* Quote */}
    <div className="border-l-2 border-white/[0.15] pl-5">
      <p className="text-gray-300 text-base italic leading-relaxed mb-2">
        "{c.quote}"
      </p>
      <p className="text-gray-600 text-[10px] uppercase tracking-widest">
        — {c.quoteAuthor}
      </p>
    </div>
  </div>
);

/* ─── Main Component ────────────────────────────────────────── */
const LawFirmCaseStudies = () => {
  const [activeFilter, setActiveFilter] = useState("Semua");
  const [selectedCase, setSelectedCase] = useState(null);

  const filtered =
    activeFilter === "Semua" ? cases : cases.filter((c) => c.category === activeFilter);

  const handleFilter = (cat) => {
    setActiveFilter(cat);
    setSelectedCase(null);
  };

  const handleCardClick = (c) => {
    setSelectedCase((prev) => (prev?.id === c.id ? null : c));
  };

  return (
    <section
      className="bg-[#3a3939] text-white py-16 sm:py-20 px-4 sm:px-6 md:px-10"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      <FontLoader />

      {/* ── Header ── */}
      <div className="max-w-6xl mx-auto mb-12 sm:mb-14 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gray-400 font-semibold mb-3">
          Rekam Jejak Kami
        </p>
        <h2
          className="text-4xl sm:text-5xl font-extrabold leading-tight"
          style={{ fontFamily: "'Oswald', sans-serif", letterSpacing: "0.01em" }}
        >
          Studi Kasus
        </h2>
        <p className="mt-4 text-gray-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
          Setiap kasus adalah kepercayaan yang kami jaga. Berikut sebagian perjalanan hukum yang telah kami selesaikan bersama klien.
        </p>
        <div className="mt-6 w-12 h-px bg-gray-600 mx-auto" />
      </div>

      {/* ── Filter Buttons ── */}
      <div className="max-w-6xl mx-auto mb-10 flex flex-wrap gap-2 sm:gap-3 justify-center">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleFilter(cat)}
            className={[
              "text-[10px] sm:text-xs font-semibold uppercase tracking-[0.12em] px-4 sm:px-5 py-2 rounded-full border transition-all duration-200 cursor-pointer",
              activeFilter === cat
                ? "bg-white/[0.10] border-white/[0.30] text-gray-200"
                : "bg-transparent border-white/[0.12] text-gray-500 hover:border-white/[0.25] hover:text-gray-300",
            ].join(" ")}
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ── Cards Grid ── */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6">
        {filtered.map((c) => (
          <CaseCard
            key={c.id}
            c={c}
            isActive={selectedCase?.id === c.id}
            onClick={() => handleCardClick(c)}
          />
        ))}
      </div>

      {/* ── Detail Panel ── */}
      {selectedCase && (
        <div className="max-w-6xl mx-auto mb-6">
          <DetailPanel c={selectedCase} onClose={() => setSelectedCase(null)} />
        </div>
      )}

      {/* ── Bottom CTA ── */}
      <div className="max-w-6xl mx-auto mt-14 sm:mt-16 text-center">
        <p className="text-gray-500 text-sm mb-6">
          Hadapi masalah hukum serupa? Kami siap membantu.
        </p>
        <a
          href="https://wa.me/6281908496264?text=Halo, saya ingin konsultasi mengenai kasus hukum saya."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-gray-600 hover:bg-gray-500 text-black font-bold text-xs sm:text-sm uppercase tracking-widest py-4 px-7 sm:px-8 rounded-full transition-all duration-300"
        >
          <WhatsAppIcon />
          Konsultasi Sekarang
        </a>
      </div>
    </section>
  );
};

export default LawFirmCaseStudies;