import { useEffect, useRef, useState } from "react";

const FontLoader = () => (
  <style>{`@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&display=swap');`}</style>
);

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
      { threshold: 0.08 },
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
  const hidden = {
    up: "opacity-0 translate-y-6",
    fade: "opacity-0",
  }[direction];
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${delay} ${visible ? "opacity-100 translate-y-0" : hidden} ${className}`}
    >
      {children}
    </div>
  );
}

export default function LawFirmServices() {
  return (
    <>
      <FontLoader />
      <section
        id="layanan"
        className="w-full min-h-screen flex flex-col md:flex-row overflow-hidden"
        style={{ fontFamily: "'Montserrat', sans-serif" }}
      >
        {/* background konten teks ── */}
        <div className="flex-1 flex flex-col justify-center bg-[#deded6] px-8 py-16 sm:px-12 md:px-12 lg:px-16">
          <Reveal direction="up" delay="delay-0">
            <h1 className="text-black font-black leading-none mb-4 text-[clamp(40px,7.5vw,86px)] tracking-tight">
              Layanan Hukum
            </h1>
          </Reveal>

          <Reveal direction="up" delay="delay-100">
            <p className="font-bold text-black text-[13px] mb-5">
            Bidang Praktik
            </p>
          </Reveal>

          <Reveal direction="up" delay="delay-200">
            <p
              className="text-neutral-700 font-normal leading-relaxed"
              style={{ fontSize: "14px", textAlign: "justify" }}
            >
              Kami menyediakan layanan hukum yang komprehensif dan terintegrasi
              untuk memenuhi kebutuhan individu maupun korporasi dalam
              menghadapi dinamika hukum yang kompleks. Didukung oleh tim
              profesional berpengalaman, kami mengedepankan pendekatan
              strategis, analitis, dan berorientasi pada solusi dalam setiap
              penanganan perkara.
            </p>
          </Reveal>

          <Reveal direction="up" delay="delay-300">
            <p
              className="text-neutral-700 font-normal leading-relaxed"
              style={{ fontSize: "14px", textAlign: "justify" }}
            >
              Layanan kami mencakup penyusunan dan peninjauan dokumen,
              pendampingan dalam negosiasi, serta representasi dalam litigasi
              maupun penyelesaian sengketa alternatif. Setiap penugasan
              dilaksanakan dengan standar profesionalisme tinggi, menjunjung
              prinsip ketelitian, kehati-hatian, serta kepatuhan terhadap
              peraturan yang berlaku.
            </p>
          </Reveal>
          <Reveal direction="up" delay="delay-400">
            <p
              className="text-neutral-700 font-normal leading-relaxed"
              style={{ fontSize: "14px", textAlign: "justify" }}
            >
              Kami berkomitmen untuk memberikan solusi yang tepat, efektif, dan
              berkelanjutan, dengan mengutamakan integritas, kerahasiaan, serta
              perlindungan kepentingan terbaik klien sebagai mitra hukum yang
              tepercaya.
            </p>
          </Reveal>
          {/* URL */}
          <Reveal direction="fade" delay="delay-600" className="mt-10">
            <div className="flex items-center gap-4">
              <div className="flex-1 h-px bg-neutral-300" />
              <span
                className="text-[9px] tracking-[0.3em] uppercase text-neutral-400 whitespace-nowrap"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                www.ksmco.com
              </span>
            </div>
          </Reveal>
        </div>
        {/* foto dengan padding */}
        <div className="relative flex-shrink-0 w-full md:w-[46%] flex items-center justify-center min-h-[340px] md:min-h-0">
          {/* Split background */}
          <div className="absolute inset-0 flex">
            <div className="w-[20%] bg-white" />
            <div className="w-[80%] bg-[#2a2a2a]" />
          </div>
          {/* Foto dengan padding  */}
          <div className="relative z-10 w-full flex items-center justify-center py-8 pr-8 pl-0">
            <div className="w-full max-w-[480px] aspect-[4/3] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=900&q=85"
                alt="Legal Services"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
