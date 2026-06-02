import { useState, useEffect, useRef } from "react";
import logoImg from "/src/assets/image/logo.png";

const FontLoader = () => (
  <style>{`@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&family=Oswald:wght@300;400;500;600;700&display=swap');`}</style>
);

const navLinks = [
  { label: "Beranda", target: "hero" },
  { label: "Tentang", target: "about" },
  { label: "Layanan", target: "layanan" },
  { label: "Kontak", target: "kontak" },
];

export default function LawFirmHero() {
  const [loaded, setLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const handler = (e) => {
      if (menuOpen && menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [menuOpen]);

  const scrollToSection = (id) => {
    if (!id) return;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleNavClick = (target) => {
    scrollToSection(target);
    setMenuOpen(false);
  };

  const fi = (delay = "") =>
    `transition-all duration-700 ease-out ${
      loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
    } ${delay}`;

  const mobileNavItems = [
    { num: "01", label: "Beranda", target: "hero" },
    { num: "02", label: "Tentang", target: "about" },
    { num: "03", label: "Layanan", target: "layanan" },
    { num: "04", label: "Kontak", target: "kontak" },
  ];

  return (
    <>
      <FontLoader />
      <div
        id="hero"
        className="relative w-full min-h-screen overflow-hidden bg-neutral-900"
        style={{ fontFamily: "'Montserrat', sans-serif" }}
      >
        {/*  Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 z-10 bg-black/55" />
          <img
            src="/src/assets/image/hukum.jpg"
            alt="Law Firm Background"
            className="w-full h-full object-cover object-center scale-105"
          />
        </div>
        {/* NAVBAR */}
        <nav
          className={` absolute top-0 left-0 right-0 z-[150] flex items-center justify-between px-6 py-6 md:px-12 md:py-8 ${fi("delay-100")} `}
        >
          {/* Logo Nav */}
          <div className="flex items-center gap-2.5 z-[200]">
            <img
              src={logoImg}
              alt="KSM.CO Logo"
              className="w-7 h-7 object-contain "
              style={{ filter: "invert(1) brightness(1)" }}
            />
            <span
              className="text-[11px] font-semibold tracking-[0.22em] text-white uppercase"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              KSM&.CO
            </span>
          </div>
          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.target)}
                className="text-[13px] font-medium tracking-wide text-white/70 hover:text-white transition-colors duration-200 bg-transparent border-none cursor-pointer"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden z-[200] flex flex-col justify-center items-center gap-[5px] w-10 h-10 cursor-pointer bg-transparent border-none p-1"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span
              className={`block w-6 h-[2px] bg-white origin-center transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`}
            />
            <span
              className={`block w-6 h-[2px] bg-white transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : "opacity-100 scale-x-100"}`}
            />
            <span
              className={`block w-6 h-[2px] bg-white origin-center transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`}
            />
          </button>
        </nav>

        {/* Backdrop */}
        <div
          className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden transition-opacity duration-300 ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
          onClick={() => setMenuOpen(false)}
        />

        {/* Drawer */}
        <div
          ref={menuRef}
          className={`fixed top-0 right-0 z-50 h-full w-72 bg-neutral-950/95 backdrop-blur-2xl shadow-2xl md:hidden flex flex-col pt-24 pb-10 transition-transform duration-300 ease-in-out ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white/30 to-transparent" />

          <div className="flex flex-col">
            {mobileNavItems.map((item, i) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.target)}
                className={`w-full text-left px-8 py-4 text-base font-medium tracking-[0.15em] uppercase text-white/80 hover:text-white hover:bg-white/5 border-b border-white/5 transition-all duration-200 bg-transparent cursor-pointer ${menuOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"}`}
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  transitionDelay: menuOpen ? `${100 + i * 60}ms` : "0ms",
                }}
              >
                <span className="flex items-center gap-3">
                  <span className="text-white/20 text-xs font-mono">
                    {item.num}
                  </span>
                  {item.label}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-auto px-8">
            <p
              className="text-center text-[9px] tracking-[0.3em] uppercase text-white/20"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              WWW.KSM&CO.COM
            </p>
          </div>
        </div>

        {/* HERO CONTENT */}
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center overflow-hidden">
          {/* ── Logo Image  ── */}
          <div
            className={`mb-5 ${fi("delay-200")}`}
            style={{
              width: "clamp(80px, 18vw, 160px)",
              height: "clamp(80px, 18vw, 160px)",
            }}
          >
            <img
              src={logoImg}
              alt="KSM Law Firm Logo"
              className="w-full h-full object-contain"
              style={{
                filter:
                  "invert(1) brightness(1.1) drop-shadow(0 0 18px rgba(255,255,255,0.18))",
              }}
            />
          </div>

          {/*  Headline */}
          <div
            className={`relative w-full flex flex-row items-center justify-center leading-none ${fi("delay-300")}`}
            style={{ overflow: "visible" }}
          >
            <span
              className="font-black text-white flex-shrink-0"
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: "clamp(52px, 14vw, 130px)",
                letterSpacing: "0.01em",
              }}
            >
              LAW&nbsp;
            </span>
            <span
              className="font-black text-neutral-900 flex-shrink-0"
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: "clamp(52px, 14vw, 130px)",
                letterSpacing: "0.01em",
                background: "rgba(200,200,200,0.75)",
                backdropFilter: "blur(8px)",
                paddingLeft: "1rem",
                paddingRight: "100vw",
                marginRight: "-100vw",
              }}
            >
              FIRM
            </span>
          </div>

          {/* Tagline  */}
          <p
            className={`mt-5 max-w-xs sm:max-w-md text-[13px] sm:text-[14px] font-light leading-relaxed text-white/65 ${fi("delay-500")}`}
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            A law firm is a professional organization offering legal services to
            clients, ranging from individuals to corporations.
          </p>
          {/* contact us */}
          <a href="https://wa.me/6281908496264?">
            <button
              className={`group flex items-stretch border-none cursor-pointer bg-transparent p-0 w-fit mt-5 max-w-xs sm:max-w-md text-[13px] sm:text-[14px] font-light leading-relaxed text-white/65 ${fi("delay-500")}`}
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              <span className="font-60px relative text-white/65 hover:text-black cursor-pointer transition-all ease-in-out before:transition-[width] before:ease-in-out before:duration-700 before:absolute before:bg-gray-400 before:origin-center before:h-[1px] before:w-0 hover:before:w-[50%] before:bottom-0 before:left-[50%] after:transition-[width] after:ease-in-out after:duration-700 after:absolute after:bg-gray-400 after:origin-center after:h-[1px] after:w-0 hover:after:w-[50%] after:bottom-0 after:right-[50%]">
                KONTAK KAMI
              </span>
            </button>
          </a>
        </div>

        {/* Bottom Bar */}
        <div
          className={`absolute bottom-6 left-0 right-0 z-10 px-8 flex flex-col items-center md:items-end ${fi("delay-700")}`}
        >
          <div className="hidden md:block w-2/5 h-px bg-white/25 mb-3" />
          <span
            className="text-[9px] tracking-[0.35em] uppercase text-white/40"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            www.ksm&co.com
          </span>
        </div>
      </div>
    </>
  );
}
