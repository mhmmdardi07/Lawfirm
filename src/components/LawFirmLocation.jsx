import React from "react";

const FontLoader = () => (
  <style>{`@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&family=Oswald:wght@300;400;500;600;700&display=swap');`}</style>
);

const MapPinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.77a16 16 0 0 0 6.29 6.29l1.85-1.85a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
);

const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const ExternalLinkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/>
    <line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
);

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/place/Kantor+Hukum+K.S.M+%26+Co./@-6.5456198,106.8059423,68m/data=!3m1!1e3!4m14!1m7!3m6!1s0x2e69c3153b3510fd:0xb9cf49755d3cbeec!2sKSM%26CO!8m2!3d-6.5453814!4d106.8058976!16s%2Fg%2F11t61b8bgw!3m5!1s0x2e69c3f7ff41a1c3:0x6b4024150b66b678!8m2!3d-6.5455081!4d106.8059637!16s%2Fg%2F11ssxhdjkv?entry=ttu&g_ep=EgoyMDI2MDUwMi4wIKXMDSoASAFQAw%3D%3D";

const EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d68.18!2d106.8059423!3d-6.5456198!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69c3f7ff41a1c3%3A0x6b4024150b66b678!2sKantor%20Hukum%20K.S.M%20%26%20Co.!5e0!3m2!1sen!2sid!4v1620000000000!5m2!1sen!2sid";

const LawFirmLocation = () => {
  return (
    <section className="bg-[#3a3939] text-white py-20 px-4 md:px-10" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      <FontLoader />
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-14 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gray-400 font-semibold mb-3">
          Temukan Kami
        </p>
        <h2
          className="text-4xl md:text-5xl font-extrabold leading-tight"
          style={{ fontFamily: "'Oswald', sans-serif", letterSpacing: "0.01em" }}
        >
          Lokasi Kantor
        </h2>
        <p className="mt-4 text-gray-400 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
          Kami siap menyambut Anda untuk konsultasi hukum secara langsung di kantor kami.
        </p>
        <div className="mt-6 w-12 h-0.5 bg-gray-600 mx-auto" />
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">

        {/* Left: Info Card */}
        <div className="flex flex-col gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-gray-600 text-black">
              Kantor Utama
            </span>
          </div>

          <h3
            className="text-3xl font-extrabold text-white"
            style={{ fontFamily: "'Oswald', sans-serif", letterSpacing: "0.01em" }}
          >
            KSM &amp; CO.
          </h3>

          {/* Info rows */}
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-4 p-4 rounded-xl border border-white/10 bg-white/[0.03]">
              <span className="text-gray-400 mt-0.5 flex-shrink-0"><MapPinIcon /></span>
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-500 mb-1">Alamat</p>
                <p className="text-gray-200 text-sm leading-relaxed">
                  Pasir Jambu, Kec. Sukaraja,<br />
                  Kabupaten Bogor, Jawa Barat
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl border border-white/10 bg-white/[0.03]">
              <span className="text-gray-400 mt-0.5 flex-shrink-0"><PhoneIcon /></span>
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-500 mb-1">Telepon</p>
                <a href="tel:+6287731777054" className="text-gray-200 text-sm hover:text-gray-300 transition-colors">
                  +62 08773177705 4
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl border border-white/10 bg-white/[0.03]">
              <span className="text-gray-400 mt-0.5 flex-shrink-0"><MailIcon /></span>
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-500 mb-1">Email</p>
                <a href="mailto:info@ksm-co.com" className="text-gray-200 text-sm hover:text-gray-300 transition-colors">
                  info@ksm-co.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl border border-white/10 bg-white/[0.03]">
              <span className="text-gray-400 mt-0.5 flex-shrink-0"><ClockIcon /></span>
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-500 mb-1">Jam Operasional</p>
                <p className="text-gray-200 text-sm">Senin – Jumat: 09.00 – 18.00</p>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 mt-2">
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-gray-600 hover:bg-gray-500 text-black font-bold text-sm uppercase tracking-widest py-4 px-6 rounded-full transition-all duration-300"
            >
              <MapPinIcon />
              Buka di Google Maps
            </a>
            <a
              href="https://wa.me/6281908496264?text=Halo, saya ingin konsultasi hukum di kantor KSM& %20 Co."
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 border border-white/20 hover:border-gray-500 hover:text-gray-400 text-white font-bold text-sm uppercase tracking-widest py-4 px-6 rounded-full transition-all duration-300"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Konsultasi via WA
            </a>
          </div>
        </div>

        {/* Right: Google Maps Embed */}
        <div className="relative rounded-2xl overflow-hidden border border-white/10 h-[420px] lg:h-auto min-h-[420px]">
          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-gray-500 z-10 rounded-tl-2xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-gray-500 z-10 rounded-br-2xl pointer-events-none" />

          <iframe
            title="Lokasi Kantor KSM & Co."
            src={EMBED_URL}
            width="100%"
            height="100%"
            style={{ border: 0, filter: "grayscale(20%) contrast(1.05)", minHeight: "420px" }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />

          {/* Floating button di atas peta */}
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-2 bg-black/80 hover:bg-gray-600 hover:text-black text-white text-xs font-semibold uppercase tracking-widest px-5 py-2.5 rounded-full border border-white/20 transition-all duration-300 whitespace-nowrap backdrop-blur-sm"
          >
            <ExternalLinkIcon />
            Buka di Google Maps
          </a>
        </div>
      </div>
    </section>
  );
};

export default LawFirmLocation;