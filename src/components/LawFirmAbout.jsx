import { useEffect, useRef, useState } from "react";
import fotodua from "../assets/image/pakmarvindua.jpeg";
import fotoempat from "../assets/image/fotoempat.jpeg";

const FontLoader = () => (
  <style>{`@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&family=Playfair+Display:wght@700;800;900&display=swap');`}</style>
);

const IMG_1 = fotodua;
const IMG_7 = "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=500&q=80";
const IMG_2 = "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=500&q=80";
const IMG_6 = fotoempat;

function useInView() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = "delay-0", direction = "up", className = "" }) {
  const [ref, visible] = useInView();
  const base = "transition-all duration-700 ease-out";
  const hidden = {
    up:    "opacity-0 translate-y-8",
    left:  "opacity-0 -translate-x-8",
    right: "opacity-0 translate-x-8",
    fade:  "opacity-0",
  }[direction];
  const shown = "opacity-100 translate-y-0 translate-x-0";
  return (
    <div ref={ref} className={`${base} ${delay} ${visible ? shown : hidden} ${className}`}>
      {children}
    </div>
  );
}

export default function LawFirmAbout() {
  return (
    <>
      <FontLoader />
      {/* id about */}
      <section
        id="about"
        className="w-full min-h-screen bg-white overflow-hidden"
        style={{ fontFamily: "'Montserrat', sans-serif" }}
      >
        <div className="flex flex-col md:flex-row min-h-screen">
          {/* Foto grid  */}
          <Reveal
            direction="left"
            delay="delay-100"
            className="w-full md:w-[55%] flex-shrink-0 bg-white p-2 gap-2 flex"
            style={{ minHeight: "60vw" }}
          >
            {/* Kolom 1 */}
            <div className="flex flex-col gap-2 flex-1">
              <div className="overflow-hidden" style={{ flex: "0 0 calc(65% - 4px)" }}>
                <img src={IMG_1} alt="foto 1" className="w-full h-full object-cover" />
              </div>
              <div className="overflow-hidden" style={{ flex: "0 0 calc(35% - 4px)" }}>
                <img src={IMG_7} alt="foto 7" className="w-full h-full object-cover" />
              </div>
            </div>
            {/* Kolom 2 */}
            <div className="flex flex-col gap-2 flex-1">
              <div className="overflow-hidden" style={{ flex: "0 0 calc(35% - 4px)" }}>
                <img src={IMG_2} alt="foto 2" className="w-full h-full object-cover" />
              </div>
              <div className="overflow-hidden" style={{ flex: "0 0 calc(65% - 4px)" }}>
                <img src={IMG_6} alt="foto 6" className="w-full h-full object-cover" />
              </div>
            </div>
          </Reveal>
          {/*  KONTEN ABOUT US  */}
          <div className="flex-1 flex flex-col justify-between bg-white px-8 py-10 md:px-12 md:py-14 lg:px-14 lg:py-16">
            <Reveal direction="up" delay="delay-200">
              <h2
                className="font-black text-black leading-none mb-0"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "70px",
                }}
              >
                Tentang Kami
              </h2>
            </Reveal>
            <div className="flex flex-col gap-4 mt-6 md:mt-auto">
              <Reveal direction="up" delay="delay-300">
                <h3
                  className="text-black font-bold"
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "14px",
                    letterSpacing: "0.02em",
                    textAlign: "right",
                  }}
                >
                  Apa itu law firm?
                </h3>
              </Reveal>

              <Reveal direction="up" delay="delay-400">
                <p
                  className="text-neutral-700 font-normal leading-relaxed"
                  style={{ fontSize: "14px", textAlign: "justify" }}
                >
                  Sebuah firma hukum adalah organisasi profesional yang menawarkan layanan hukum kepada klien, mulai dari individu hingga perusahaan. Kami hadir untuk memberikan solusi hukum terpercaya yang berintegritas tinggi dan berpengalaman di berbagai bidang hukum nasional maupun internasional. Kami memastikan setiap klien mendapatkan perwakilan hukum terbaik yang mereka butuhkan.
                </p>
              </Reveal>
              <Reveal direction="up" delay="delay-500">
                <p
                  className="text-neutral-700 font-normal leading-relaxed"
                  style={{ fontSize: "14px", textAlign: "justify" }}
                >
                  Dengan tim pengacara berpengalaman dan dedikasi penuh terhadap keadilan, kami memastikan setiap klien mendapatkan representasi terbaik. Komitmen kami adalah memberikan pelayanan hukum yang transparan, profesional, dan berorientasi pada hasil yang optimal bagi setiap pihak yang kami wakili.
                </p>
              </Reveal>
            </div>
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
        </div>
      </section>
    </>
  );
}