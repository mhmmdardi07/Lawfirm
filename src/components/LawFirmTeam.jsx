import { useEffect, useRef, useState } from "react";
import foto1 from "../assets/image/pakmarvindua.jpeg";
import foto2 from "../assets/image/pakzuk.jpeg";


const phoneNumber = "6281908496264";
const waLink = `https://wa.me/${phoneNumber}`;

const advocates = [
  {
    id: 1,
    name: "Marvin Leouhenapessy, S.H.",
    role: "Senior Partner",
    photo: foto1,
    experience: "18+",
    cases: "200+",
    bio: "Advokat senior dengan spesialisasi di bidang hukum pidana korporasi dan litigasi komersial. Lulusan Fakultas Hukum UI dengan gelar magister dari Leiden University, Belanda.",
    education: ["S.H. — Universitas Indonesia", "LL.M. — Leiden University, Belanda"],
    expertise: ["Hukum Pidana", "Hukum Bisnis", "Litigasi", "Arbitrase"],
  },
  {
    id: 2,
    name: "pak zul",
    role: "Partner",
    photo: foto2,
    experience: "12+",
    cases: "150+",
    bio: "Advokat berpengalaman di bidang hukum keluarga dan perdata. Dikenal karena pendekatan empatik dan rekam jejak penyelesaian sengketa yang kuat.",
    education: ["S.H. — Universitas Gadjah Mada", "M.H. — Universitas Indonesia"],
    expertise: ["Hukum Keluarga", "Hukum Perdata", "Mediasi", "Konsultasi"],
  },
];

const FontLoader = () => (
  <style>{`@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&family=Playfair+Display:wght@700;800;900&display=swap');`}</style>
);

function useInView() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.08 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = "delay-0", direction = "up", className = "" }) {
  const [ref, visible] = useInView();
  const hidden = { up: "opacity-0 translate-y-5", fade: "opacity-0", left: "opacity-0 -translate-x-5" }[direction] ?? "opacity-0 translate-y-5";
  return (
    <div ref={ref} className={`transition-all duration-700 ease-out ${delay} ${visible ? "opacity-100 translate-y-0 translate-x-0" : hidden} ${className}`}>
      {children}
    </div>
  );
}

function AdvocateCard({ advocate, delay }) {
  return (
    <Reveal direction="up" delay={delay} className="flex-1 min-w-0">
      <div className="group flex flex-col h-full">

        {/* Foto */}
        <div className="relative w-full overflow-hidden" style={{ aspectRatio: "3/3.8" }}>
          <img
            src={advocate.photo}
            alt={advocate.name}
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

          {/* Badge role */}
          <div className="absolute top-3 left-3">
            <span className="text-[8px] tracking-[0.2em] uppercase text-white/60 bg-white/10 px-2.5 py-1 backdrop-blur-sm"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}>
              {advocate.role}
            </span>
          </div>

          {/* Nama */}
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <h3
              className="text-white font-black leading-tight"
              style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(15px, 2vw, 20px)" }}
            >
              {advocate.name}
            </h3>
          </div>
        </div>

        {/* Stats */}
        <div className="flex border-t border-white/10">
          <div className="flex-1 py-3 text-center border-r border-white/10">
            <p className="text-white font-bold text-base" style={{ fontFamily: "'Montserrat', sans-serif" }}>{advocate.experience}</p>
            <p className="text-[8px] tracking-[0.18em] uppercase text-white/35 mt-0.5">Tahun</p>
          </div>
          <div className="flex-1 py-3 text-center">
            <p className="text-white font-bold text-base" style={{ fontFamily: "'Montserrat', sans-serif" }}>{advocate.cases}</p>
            <p className="text-[8px] tracking-[0.18em] uppercase text-white/35 mt-0.5">Kasus</p>
          </div>
        </div>

        {/* Detail */}
        <div className="flex-1 border-t border-white/10 pt-4 pb-1 flex flex-col gap-4">

          <p className="text-white/55 text-xs leading-relaxed" style={{ fontFamily: "'Montserrat', sans-serif", textAlign: "justify" }}>
            {advocate.bio}
          </p>

          {/* Keahlian */}
          <div>
            <p className="text-[8px] tracking-[0.22em] uppercase text-white/25 mb-2" style={{ fontFamily: "'Montserrat', sans-serif" }}>Bidang Keahlian</p>
            <div className="flex flex-wrap gap-1.5">
              {advocate.expertise.map((item, i) => (
                <span key={i} className="text-[9px] tracking-wide px-2.5 py-1 border border-white/15 text-white/50"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}>
                  {item}
                </span>
              ))}
            </div>
          </div>
          {/* Pendidikan */}
          <div>
            <p className="text-[8px] tracking-[0.22em] uppercase text-white/25 mb-2" style={{ fontFamily: "'Montserrat', sans-serif" }}>Pendidikan</p>
            <ul className="space-y-1">
              {advocate.education.map((edu, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-white/25 flex-shrink-0" />
                  <span className="text-[11px] text-white/45" style={{ fontFamily: "'Montserrat', sans-serif" }}>{edu}</span>
                </li>
              ))}
            </ul>
          </div>
          {/* CTA */}
          <a href={waLink}>
          <button
            className="mt-auto w-full py-2.5 border border-white/20 text-white/60 text-[9px] tracking-[0.22em] uppercase hover:bg-white hover:text-neutral-900 transition-all duration-300"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Konsultasi Sekarang
          </button>
          </a>
        </div>
      </div>
    </Reveal>
  );
}

export default function LawFirmTeam() {
  return (
    <>
      <FontLoader />
      <section
        id="tim"
        className="w-full bg-[#2a2a2a] overflow-hidden"
        style={{ fontFamily: "'Montserrat', sans-serif" }}
      >
        <div className="max-w-5xl mx-auto px-6 sm:px-10 md:px-14 py-12 md:py-16">
          {/* Header */}
          <div className="mb-8 md:mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <Reveal direction="up">
              <p className="text-[8px] tracking-[0.28em] uppercase text-white/25 mb-2" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                KSM & Co. Law Firm
              </p>
              <h2
                className="text-white font-black leading-none tracking-tight"
                style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 70px)" }}
              >
                Tim Advokat
              </h2>
            </Reveal>
            <Reveal direction="fade" delay="delay-100">
              <p className="text-white/35 text-[11px] leading-relaxed max-w-[220px]" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                Para profesional hukum kami siap mendampingi Anda.
              </p>
            </Reveal>
          </div>
          <Reveal direction="fade">
            <div className="w-full h-px bg-white/10 mb-8 md:mb-10" />
          </Reveal>
          {/* 2 kartu sebelahan */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-7 md:gap-10">
            {advocates.map((adv, idx) => (
              <AdvocateCard key={adv.id} advocate={adv} delay={idx === 0 ? "delay-100" : "delay-200"} />
            ))}
          </div>
          {/* Footer */}
          <Reveal direction="fade" delay="delay-300" className="mt-10 md:mt-12">
            <div className="flex items-center gap-4">
              <div className="flex-1 h-px bg-white/10" />
              <span className="text-[8px] tracking-[0.3em] uppercase text-white/20 whitespace-nowrap" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                www.ksmco.com
              </span>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}