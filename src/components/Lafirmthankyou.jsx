import React from "react";
import logoImg from "/src/assets/image/logo.png";

const phoneNumber = "6281908496264";
const waLink = `https://wa.me/${phoneNumber}`;


const LawFirmThankYou = () => {
  return (
    <section className="relative w-full min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-6 md:px-10 py-4">
        {/* Logo kiri */}
        <div className="flex items-center gap-2">
          <img
            src={logoImg}
            alt="KSM & Co. Logo"
            className="w-7 h-7 object-contain"
            style={{ filter: "invert(1) brightness(1)" }}
          />
          <span className="text-white font-bold text-sm md:text-base tracking-widest uppercase"
                style={{ fontFamily: "'Montserrat', sans-serif" }}>
            KSM&.CO
          </span>
        </div>
      </nav>
      {/* Hero Section */}
      <div className="relative flex-1 flex items-center justify-center min-h-screen overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=1600&q=80')",
          }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/55" />

        {/* Content */}
        <div className="relative z-10 text-center text-white px-4 max-w-2xl mx-auto flex flex-col items-center">
          {/* Logo */}
          <div className="mb-6" style={{ width: "clamp(80px, 14vw, 130px)", height: "clamp(80px, 14vw, 130px)" }}>
            <img
              src={logoImg}
              alt="KSM & Co. Logo"
              className="w-full h-full object-contain"
              style={{ filter: "invert(1) brightness(1.1) drop-shadow(0 0 18px rgba(255,255,255,0.18))" }}
            />
          </div>

          {/* Thank You Heading */}
          <h1
            className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-none mb-6"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            Thank You
          </h1>

          {/* Subtext */}
          <p className="text-sm md:text-base text-gray-200 leading-relaxed mb-8 max-w-md">
            Thank you for your attention! A law firm plays a vital role in providing legal
            guidance, ensuring justice, and maintaining society's legal framework.
          </p>

          {/* CTA Button */}
          <a
            href={waLink}
            className="inline-block border border-white text-white text-sm font-semibold tracking-widest uppercase px-8 py-3 rounded-full bg-white/10 hover:bg-white hover:text-black transition-all duration-300"
          >
            Contact Us Now
          </a>

          {/* Website URL */}
          <p className="mt-8 text-xs text-gray-400 tracking-widest">
            www.ksm&co.com
          </p>
        </div>
      </div>
    </section>
  );
};

export default LawFirmThankYou;