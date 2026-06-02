import { useEffect, useRef, useState } from "react";
import gedungBg from "../assets/image/gedungdua.png";
import FlowingMenu from "../assets/FlowingMenu";
import hakkekayaan from "../assets/image/hakkekayaan.jpg";
import hukumbisnis from "../assets/image/hukumbisnis.jpg";
import hukumkeluarga from "../assets/image/hukumkeluarga.jpg";
import hukumpajak from "../assets/image/hukumpajak.jpg";
import konsultasi from "../assets/image/konsultasi.jpg";
import litigasi from "../assets/image/litigasi.jpg";
import hukumpidana from "../assets/image/hukumpidana.jpg";
import hukumperdata from "../assets/image/hukumperdata.jpg";

//  Data  lengkap dengan popup content 
const leftItems = [
  {
    link: "#",
    text: "Hukum Pidana",
    waLink: "https://wa.me/6281908496264?text=Halo%20Bapak%2FIbu%2C%20saya%20ingin%20berkonsultasi%20mengenai%20*Hukum%20Pidana*.%20Apakah%20bisa%20dijadwalkan%3F%20Terima%20kasih.",
    image: hukumpidana,
    tag: "Pidana",
    description:
      "Kami menangani perkara pidana mulai dari tahap penyelidikan, penyidikan, penuntutan, hingga persidangan dengan pendampingan penuh dari tim advokat berpengalaman.",
    points: [
      "Pendampingan tersangka & terdakwa",
      "Praperadilan & upaya hukum",
      "Perkara korupsi & tindak pidana korupsi",
      "Delik aduan & penghinaan",
    ],
  },
  {
    link: "#",
    text: "Hukum Perdata",
    waLink: "https://wa.me/6281908496264?text=Halo%20Bapak%2FIbu%2C%20saya%20ingin%20berkonsultasi%20mengenai%20*Hukum%20Perdata*.%20Apakah%20bisa%20dijadwalkan%3F%20Terima%20kasih.",
    image: hukumperdata,
    tag: "Perdata",
    description:
      "Penyelesaian sengketa keperdataan antar individu maupun badan hukum, termasuk gugatan wanprestasi, perbuatan melawan hukum, dan sengketa kepemilikan.",
    points: [
      "Gugatan wanprestasi",
      "Sengketa kepemilikan aset",
      "Perbuatan melawan hukum",
      "Eksekusi putusan pengadilan",
    ],
  },
  {
    link: "#",
    text: "Hukum Bisnis",
    waLink: "https://wa.me/6281908496264?text=Halo%20Bapak%2FIbu%2C%20saya%20ingin%20berkonsultasi%20mengenai%20*Hukum%20Bisnis*.%20Apakah%20bisa%20dijadwalkan%3F%20Terima%20kasih.",
    image: hukumbisnis,
    tag: "Bisnis",
    description:
      "Layanan hukum komprehensif untuk kebutuhan korporasi, mulai dari pendirian perusahaan, kontrak komersial, hingga restrukturisasi dan akuisisi.",
    points: [
      "Pendirian & likuidasi badan usaha",
      "Perjanjian & kontrak komersial",
      "Merger, akuisisi & due diligence",
      "Kepatuhan regulasi bisnis",
    ],
  },
  {
    link: "#",
    text: "Hukum Keluarga",
    waLink: "https://wa.me/6281908496264?text=Halo%20Bapak%2FIbu%2C%20saya%20ingin%20berkonsultasi%20mengenai%20*Hukum%20Keluarga*.%20Apakah%20bisa%20dijadwalkan%3F%20Terima%20kasih.",
    image: hukumkeluarga,
    tag: "Keluarga",
    description:
      "Pendampingan hukum untuk urusan keluarga yang sensitif dengan penuh empati, profesionalisme, dan kerahasiaan penuh.",
    points: [
      "Perceraian & hak asuh anak",
      "Pembagian harta gono-gini",
      "Adopsi & perwalian",
      "Perjanjian pra-nikah",
    ],
  },
];

const rightItems = [
  {
    link: "#",
    text: "Hak Kekayaan",
    waLink: "https://wa.me/6281908496264?text=Halo%20Bapak%2FIbu%2C%20saya%20ingin%20berkonsultasi%20mengenai%20*Hak%20Kekayaan%20Intelektual*.%20Apakah%20bisa%20dijadwalkan%3F%20Terima%20kasih.",
    image: hakkekayaan,
    tag: "HKI",
    description:
      "Perlindungan menyeluruh atas aset intelektual klien, termasuk pendaftaran, pemantauan, dan penindakan pelanggaran hak cipta, merek, dan paten.",
    points: [
      "Pendaftaran merek & paten",
      "Hak cipta & desain industri",
      "Sengketa pelanggaran HKI",
      "Lisensi & perjanjian IP",
    ],
  },
  {
    link: "#",
    text: "Hukum Pajak",
    waLink: "https://wa.me/6281908496264?text=Halo%20Bapak%2FIbu%2C%20saya%20ingin%20berkonsultasi%20mengenai%20*Hukum%20Pajak*.%20Apakah%20bisa%20dijadwalkan%3F%20Terima%20kasih.",
    image: hukumpajak,
    tag: "Pajak",
    description:
      "Konsultasi dan pendampingan sengketa perpajakan, termasuk keberatan, banding di Pengadilan Pajak, hingga peninjauan kembali di Mahkamah Agung.",
    points: [
      "Keberatan & banding pajak",
      "Pengadilan Pajak & Mahkamah Agung",
      "Perencanaan pajak legal",
      "Pemeriksaan & penyidikan pajak",
    ],
  },
  {
    link: "#",
    text: "Litigasi",
    waLink: "https://wa.me/6281908496264?text=Halo%20Bapak%2FIbu%2C%20saya%20ingin%20berkonsultasi%20mengenai%20*Litigasi*.%20Apakah%20bisa%20dijadwalkan%3F%20Terima%20kasih.",
    image: litigasi,
    tag: "Litigasi",
    description:
      "Tim litigator kami berpengalaman mewakili klien di seluruh tingkatan pengadilan, dari Pengadilan Negeri hingga Mahkamah Agung.",
    points: [
      "Representasi di semua tingkatan pengadilan",
      "Arbitrase & mediasi",
      "Eksekusi & upaya hukum luar biasa",
      "Sita jaminan & conservatoir beslag",
    ],
  },
  {
    link: "#",
    text: "Konsultasi",
    waLink: "https://wa.me/6281908496264?text=Halo%20Bapak%2FIbu%2C%20saya%20ingin%20berkonsultasi%20mengenai%20*Layanan%20Konsultasi%20Hukum*.%20Apakah%20bisa%20dijadwalkan%3F%20Terima%20kasih.",
    image: konsultasi,
    tag: "Konsultasi",
    description:
      "Layanan konsultasi hukum berkualitas tinggi untuk individu maupun perusahaan, tersedia secara tatap muka maupun daring.",
    points: [
      "Konsultasi tatap muka & online",
      "Legal opinion & memorandum",
      "Review dokumen & kontrak",
      "Retainer bulanan untuk korporasi",
    ],
  },
];

//  Font
const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&family=Playfair+Display:wght@700;800;900&display=swap');
  `}</style>
);

// Reveal on scroll
function useInView() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.05 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({
  children,
  delay = "delay-0",
  direction = "up",
  className = "",
}) {
  const [ref, visible] = useInView();
  const hidden =
    {
      up: "opacity-0 translate-y-6",
      fade: "opacity-0",
      left: "opacity-0 -translate-x-6",
    }[direction] ?? "opacity-0 translate-y-6";

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${delay} ${
        visible ? "opacity-100 translate-y-0 translate-x-0" : hidden
      } ${className}`}
    >
      {children}
    </div>
  );
}

//  Main 
export default function LawFirmCulture() {
  return (
    <>
      <FontLoader />
      <section
        id="culture"
        className="relative w-full overflow-hidden flex flex-col min-h-screen"
        style={{ fontFamily: "'Montserrat', sans-serif" }}
      >
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/70 z-10" />
          <img
            src={gedungBg}
            alt=""
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col flex-1 justify-center py-12 px-0">
          {/* Judul */}
          <Reveal direction="up" className="text-center mb-8 px-6">
            <h1
              className="text-white font-black leading-none tracking-tight"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(28px, 5vw, 68px)",
              }}
            >
              Bidang Layanan
            </h1>
            <p className="text-white/40 text-xs tracking-widest uppercase mt-3">
              Klik layanan untuk detail lebih lanjut
            </p>
          </Reveal>

          {/* FlowingMenu */}
          <Reveal direction="up" delay="delay-150" className="w-full">
            <div className="w-full h-[560px] sm:h-[360px] md:h-[400px] lg:h-[440px] xl:h-[480px]">
              <FlowingMenu
                columns={2}
                leftItems={leftItems}
                rightItems={rightItems}
                speed={15}
                textColor="#ffffff"
                borderColor="rgba(255,255,255,0.15)"
                dividerColor="rgba(255,255,255,0.2)"
              />
            </div>
          </Reveal>

          {/* Footer */}
          <Reveal direction="fade" delay="delay-300" className="px-6 mt-6">
            <div className="flex items-center gap-4">
              <div className="flex-1 h-px bg-white/20" />
              <span className="text-[9px] tracking-[0.3em] uppercase text-white/30 whitespace-nowrap">
                www.ksmco.com
              </span>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}