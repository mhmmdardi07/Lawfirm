import { useRef, useEffect, useState, useCallback } from 'react';
import { gsap } from 'gsap';

/**
 * FlowingMenu — 1 kolom atau 2 kolom, dengan popup penjelasan saat item diklik
 *
 * columns={1} → pakai props: items[]
 * columns={2} → pakai props: leftItems[], rightItems[]
 *
 * Struktur item:
 * {
 *   link        : string  — href (opsional, default '#')
 *   text        : string  — label menu
 *   image       : string  — url gambar marquee
 *   tag         : string  — badge kecil di popup (misal: 'Pidana')
 *   description : string  — deskripsi panjang di popup
 *   points      : string[] — poin-poin layanan di popup
 * }
 *
 * Jika item tidak punya `description`, klik tidak membuka popup (perilaku link biasa).
 *
 * Responsive (columns=2):
 *   - Mobile (<md) : 1 kolom stacked
 *   - Desktop (md+): 2 kolom equal-width + divider vertikal
 */
function FlowingMenu({
  items = [],
  leftItems = [],
  rightItems = [],
  columns = 1,
  speed = 15,
  textColor = '#fff',
  borderColor = 'rgba(255,255,255,0.15)',
  dividerColor = 'rgba(255,255,255,0.2)',
}) {
  const [popup, setPopup] = useState(null); // null | { text, tag, description, points }

  const openPopup  = useCallback((item) => setPopup(item), []);
  const closePopup = useCallback(() => setPopup(null), []);

  const itemProps = { speed, textColor, borderColor, onOpen: openPopup };

  const renderNav = (list, prefix) =>
    list.map((item, idx) => (
      <MenuItem
        key={`${prefix}-${idx}`}
        {...item}
        {...itemProps}
        isFirst={idx === 0}
      />
    ));

  return (
    <>
      <div className="w-full h-full overflow-hidden bg-transparent">

        {/* ── Single column ── */}
        {columns === 1 && (
          <nav className="flex flex-col h-full">
            {renderNav(items, 'i')}
          </nav>
        )}

        {/* ── Double column desktop ── */}
        {columns === 2 && (
          <>
            <div
              className="hidden md:grid h-full"
              style={{ gridTemplateColumns: '1fr 1px 1fr' }}
            >
              <nav className="flex flex-col h-full">{renderNav(leftItems,  'l')}</nav>
              <div className="self-stretch" style={{ background: dividerColor }} />
              <nav className="flex flex-col h-full">{renderNav(rightItems, 'r')}</nav>
            </div>

            {/* ── Double column mobile (stacked) ── */}
            <nav className="flex flex-col h-full md:hidden">
              {renderNav([...leftItems, ...rightItems], 'm')}
            </nav>
          </>
        )}
      </div>

      {/* ── Popup ── */}
      {popup && <Popup item={popup} onClose={closePopup} />}
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────
// MenuItem
// ─────────────────────────────────────────────────────────────────────
function MenuItem({
  link = '#',
  text = '',
  image,
  tag,
  description,
  points = [],
  waLink,
  speed = 15,
  textColor = '#fff',
  borderColor = 'rgba(255,255,255,0.15)',
  isFirst = false,
  onOpen,
}) {
  const itemRef      = useRef(null);
  const marqueeRef   = useRef(null);
  const marqueeInner = useRef(null);
  const animRef      = useRef(null);
  const [reps, setReps] = useState(8);

  const ease = { duration: 0.6, ease: 'expo' };

  const closestEdge = (mx, my, w, h) => {
    const top = (mx - w / 2) ** 2 + my ** 2;
    const bot = (mx - w / 2) ** 2 + (my - h) ** 2;
    return top < bot ? 'top' : 'bottom';
  };

  useEffect(() => {
    const calc = () => {
      const part = marqueeInner.current?.querySelector('.mq-part');
      if (!part?.offsetWidth) return;
      setReps(Math.max(8, Math.ceil(window.innerWidth / part.offsetWidth) + 2));
    };
    calc();
    window.addEventListener('resize', calc);
    return () => window.removeEventListener('resize', calc);
  }, [text, image]);

  useEffect(() => {
    const setup = () => {
      const part = marqueeInner.current?.querySelector('.mq-part');
      if (!part?.offsetWidth) return;
      animRef.current?.kill();
      animRef.current = gsap.to(marqueeInner.current, {
        x: -part.offsetWidth,
        duration: speed,
        ease: 'none',
        repeat: -1,
      });
    };
    const t = setTimeout(setup, 60);
    return () => { clearTimeout(t); animRef.current?.kill(); };
  }, [text, image, reps, speed]);

  const onEnter = (ev) => {
    if (!itemRef.current || !marqueeRef.current || !marqueeInner.current) return;
    const r    = itemRef.current.getBoundingClientRect();
    const edge = closestEdge(ev.clientX - r.left, ev.clientY - r.top, r.width, r.height);
    gsap.timeline({ defaults: ease })
      .set(marqueeRef.current,   { y: edge === 'top' ? '-101%' : '101%' }, 0)
      .set(marqueeInner.current, { y: edge === 'top' ? '101%'  : '-101%' }, 0)
      .to([marqueeRef.current, marqueeInner.current], { y: '0%' }, 0);
  };

  const onLeave = (ev) => {
    if (!itemRef.current || !marqueeRef.current || !marqueeInner.current) return;
    const r    = itemRef.current.getBoundingClientRect();
    const edge = closestEdge(ev.clientX - r.left, ev.clientY - r.top, r.width, r.height);
    gsap.timeline({ defaults: ease })
      .to(marqueeRef.current,   { y: edge === 'top' ? '-101%' : '101%' }, 0)
      .to(marqueeInner.current, { y: edge === 'top' ? '101%'  : '-101%' }, 0);
  };

  const handleClick = (ev) => {
    if (description) {
      ev.preventDefault();
      onOpen?.({ text, tag, description, points, waLink });
    }
  };

  return (
    <div
      ref={itemRef}
      className="flex-1 relative overflow-hidden bg-transparent"
      style={{ borderTop: isFirst ? 'none' : `1px solid ${borderColor}` }}
    >
      <a
        href={link}
        onClick={handleClick}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
        className="
          flex items-center justify-center
          w-full h-full
          uppercase font-semibold tracking-widest no-underline
          cursor-pointer select-none
          text-base sm:text-lg md:text-xl lg:text-2xl xl:text-[1.8vw]
          transition-opacity duration-300
        "
        style={{ color: textColor }}
      >
        {text}
      </a>

      {/* Glass marquee overlay */}
      <div
        ref={marqueeRef}
        className="absolute inset-0 overflow-hidden pointer-events-none translate-y-[101%]"
        style={{
          background:          'rgba(255,255,255,0.01)',
          backdropFilter:      'blur(2px) saturate(110%)',
          WebkitBackdropFilter:'blur(2px) saturate(110%)',
          borderTop:    '1px solid rgba(255,255,255,0.06)',
          borderBottom: '1px solid rgba(255,255,255,0.03)',
        }}
      >
        <div ref={marqueeInner} className="h-full w-max flex items-center">
          {[...Array(reps)].map((_, i) => (
            <div key={i} className="mq-part flex items-center flex-shrink-0">
              <span
                className="
                  whitespace-nowrap uppercase font-semibold tracking-widest leading-none
                  text-base sm:text-lg md:text-xl lg:text-2xl xl:text-[1.8vw]
                  px-6 md:px-[2vw]
                "
                style={{ color: 'rgba(255,255,255,0.85)' }}
              >
                {text}
              </span>
              {image && (
                <div
                  className="
                    flex-shrink-0 rounded-full bg-cover bg-center
                    w-20 h-8 sm:w-28 sm:h-10 md:w-36 md:h-12 lg:w-40 lg:h-14
                    mx-4 md:mx-[1.5vw]
                  "
                  style={{
                    backgroundImage: `url(${image})`,
                    boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
                    border:    '1px solid rgba(255,255,255,0.15)',
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────
// Popup
// ─────────────────────────────────────────────────────────────────────
function Popup({ item, onClose }) {
  const overlayRef = useRef(null);
  const cardRef    = useRef(null);

  // Animate in
  useEffect(() => {
    gsap.fromTo(overlayRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.25, ease: 'power2.out' }
    );
    gsap.fromTo(cardRef.current,
      { opacity: 0, y: 24, scale: 0.96 },
      { opacity: 1, y: 0,  scale: 1, duration: 0.35, ease: 'expo.out' }
    );
  }, []);

  // Animate out then call onClose
  const handleClose = () => {
    gsap.to(cardRef.current,    { opacity: 0, y: 16, scale: 0.97, duration: 0.2, ease: 'power2.in' });
    gsap.to(overlayRef.current, { opacity: 0, duration: 0.25, ease: 'power2.in',
      onComplete: onClose,
    });
  };

  const handleOverlay = (ev) => {
    if (ev.target === overlayRef.current) handleClose();
  };

  // Close on Escape
  useEffect(() => {
    const onKey = (ev) => { if (ev.key === 'Escape') handleClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlay}
      className="
        fixed inset-0 z-50
        flex items-center justify-center
        bg-black/50
        px-4
      "
    >
      <div
        ref={cardRef}
        className="
          relative w-full max-w-md
          bg-white rounded-2xl
          p-7 sm:p-9
          shadow-2xl
        "
      >
        {/* Close button */}
        <button
          onClick={handleClose}
          className="
            absolute top-4 right-4
            w-8 h-8 rounded-full
            flex items-center justify-center
            text-gray-400 hover:text-gray-700
            hover:bg-gray-100
            transition-colors duration-150
            text-lg font-light
          "
          aria-label="Tutup"
        >
          ✕
        </button>

        {/* Tag */}
        {item.tag && (
          <span className="
            inline-block mb-3
            text-[10px] font-semibold tracking-widest uppercase
            text-blue-700 bg-blue-50
            px-3 py-1 rounded
          ">
            {item.tag}
          </span>
        )}

        {/* Title */}
        <h2
          className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 leading-tight"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          {item.text}
        </h2>

        {/* Divider */}
        <div className="w-10 h-0.5 bg-gray-200 mb-4" />

        {/* Description */}
        {item.description && (
          <p className="text-sm text-gray-500 leading-relaxed mb-5">
            {item.description}
          </p>
        )}

        {/* Points */}
        {item.points?.length > 0 && (
          <ul className="space-y-2 mb-7">
            {item.points.map((p, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-900 flex-shrink-0" />
                {p}
              </li>
            ))}
          </ul>
        )}

        {/* Actions */}
        <div className="flex gap-3">
          <a
            href={item.waLink || "https://wa.me/6285772969562"}
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex-1 py-3 rounded-xl
              bg-gray-900 text-white
              text-sm font-semibold tracking-wide
              hover:bg-gray-700
              transition-colors duration-200
              text-center
            "
          >
            Hubungi Kami
          </a>
          <button
            onClick={handleClose}
            className="
              px-5 py-3 rounded-xl
              border border-gray-200 text-gray-500
              text-sm hover:bg-gray-50
              transition-colors duration-200
            "
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}

export default FlowingMenu;