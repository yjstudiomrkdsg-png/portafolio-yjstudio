/* ============================================================
   YJSTUDIO — PORTAFOLIO 2026 (React + Tailwind + Framer Motion)
   Estética Agencia Creativa Awwwards · #0A0A0A + #007AFF
   ============================================================ */

const { useState, useEffect, useRef } = React;
const { motion, AnimatePresence, useMotionValue, useSpring } = window.Motion;
const DATA = window.YJ_DATA;

/* ---------- Componentes utilitarios ---------- */

const Corners = ({ show = true, hoverOnly = false }) => {
  const cls = hoverOnly
    ? "opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100"
    : show
    ? "opacity-100 scale-100"
    : "opacity-0";
  return (
    <>
      <i className={`ps-corner -top-1 -left-1 ${cls}`} />
      <i className={`ps-corner -top-1 -right-1 ${cls}`} />
      <i className={`ps-corner -bottom-1 -left-1 ${cls}`} />
      <i className={`ps-corner -bottom-1 -right-1 ${cls}`} />
    </>
  );
};

// Botón magnético con Framer Motion
const MagneticButton = ({ children, href, onClick, className = "", target, rel }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18 });
  const sy = useSpring(y, { stiffness: 260, damping: 18 });

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.28);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.28);
  };
  const handleLeave = () => { x.set(0); y.set(0); };

  const Tag = href ? motion.a : motion.button;
  return (
    <Tag
      ref={ref}
      href={href}
      target={target}
      rel={rel}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.96 }}
      className={className}
    >
      {children}
    </Tag>
  );
};

// Cursor personalizado "Ver Caso"
const CustomCursor = ({ active, label }) => {
  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const sx = useSpring(mx, { stiffness: 500, damping: 32 });
  const sy = useSpring(my, { stiffness: 500, damping: 32 });
  const [isTouch, setIsTouch] = useState(true);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    setIsTouch(!fine);
    if (!fine) return;
    const move = (e) => { mx.set(e.clientX); my.set(e.clientY); };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, []);

  if (isTouch) return null;

  return (
    <motion.div
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      animate={{
        scale: active ? 1 : 0.25,
        opacity: active ? 1 : 0
      }}
      transition={{ duration: 0.18 }}
      className="fixed top-0 left-0 z-[999] pointer-events-none px-4 py-2 rounded-full bg-electric text-white font-mono text-[11px] font-bold tracking-widest uppercase shadow-[0_0_28px_rgba(0,122,255,0.65)] whitespace-nowrap"
    >
      {label || "Ver Caso ↗"}
    </motion.div>
  );
};

// Título de sección con una letra en cursiva elegante Pinyon Script
const SectionHeader = ({ index, titleParts, desc }) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.25 }}
    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
  >
    <div>
      <span className="inline-block font-mono text-[11px] tracking-[0.18em] text-electricLight uppercase mb-3">
        {index}
      </span>
      <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.05]">
        {titleParts}
      </h2>
    </div>
    {desc && <p className="max-w-lg text-sm sm:text-[15px] text-zinc-400 leading-relaxed">{desc}</p>}
  </motion.div>
);

// Animación ambiental de un mouse fantasma de diseñador dibujando un cuadro de texto / selección al fondo
const GhostDesignerCursor = () => (
  <div className="pointer-events-none fixed inset-0 z-[5] overflow-hidden hidden md:block" aria-hidden="true">
    {/* Escena 1: derecha arriba */}
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 0.7, 0.7, 0] }}
      transition={{ duration: 7, repeat: Infinity, repeatDelay: 5, ease: "easeInOut" }}
      className="absolute top-[28vh] right-[8vw]"
    >
      <motion.div
        animate={{ width: [10, 175, 175, 10], height: [10, 74, 74, 10] }}
        transition={{ duration: 7, repeat: Infinity, repeatDelay: 5, ease: "easeInOut" }}
        className="relative border border-dashed border-electric/65 bg-electric/[0.04]"
      >
        <i className="ps-corner -top-1 -left-1 scale-75" />
        <i className="ps-corner -top-1 -right-1 scale-75" />
        <i className="ps-corner -bottom-1 -left-1 scale-75" />
        <i className="ps-corner -bottom-1 -right-1 scale-75" />
        <motion.span
          animate={{ opacity: [0, 0, 1, 0] }}
          transition={{ duration: 7, repeat: Infinity, repeatDelay: 5, times: [0, 0.35, 0.55, 1] }}
          className="block p-2 font-mono text-[10px] text-electricLight/85 whitespace-nowrap"
        >
          T | YJstudio_text.psd
        </motion.span>
        {/* Puntero SVG */}
        <motion.div
          animate={{ x: [0, 168, 168, 0], y: [0, 68, 68, 0] }}
          transition={{ duration: 7, repeat: Infinity, repeatDelay: 5, ease: "easeInOut" }}
          className="absolute -top-1 -left-1 flex items-center gap-1"
        >
          <svg width="16" height="16" viewBox="0 0 20 20" fill="#007AFF" className="drop-shadow-[0_0_8px_rgba(0,122,255,0.85)]">
            <path d="M2 2L17 9L10 11L8 18L2 2Z" stroke="#ffffff" strokeWidth="1.2" />
          </svg>
          <span className="px-1.5 py-0.5 bg-electric text-white font-mono text-[8px] tracking-wider uppercase whitespace-nowrap">
            Type Tool
          </span>
        </motion.div>
      </motion.div>
    </motion.div>

    {/* Escena 2: izquierda abajo */}
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 0.65, 0.65, 0] }}
      transition={{ duration: 8, delay: 4.5, repeat: Infinity, repeatDelay: 6, ease: "easeInOut" }}
      className="absolute bottom-[22vh] left-[5vw]"
    >
      <motion.div
        animate={{ width: [8, 150, 150, 8], height: [8, 92, 92, 8] }}
        transition={{ duration: 8, delay: 4.5, repeat: Infinity, repeatDelay: 6, ease: "easeInOut" }}
        className="relative border border-electric/55 bg-electric/[0.03]"
      >
        <span className="absolute -top-4 left-0 font-mono text-[9px] text-electricLight/75 whitespace-nowrap">
          W: 1080px H: 1350px
        </span>
        <motion.div
          animate={{ x: [0, 144, 144, 0], y: [0, 86, 86, 0] }}
          transition={{ duration: 8, delay: 4.5, repeat: Infinity, repeatDelay: 6, ease: "easeInOut" }}
          className="absolute -top-1 -left-1 flex items-center gap-1"
        >
          <svg width="16" height="16" viewBox="0 0 20 20" fill="#007AFF" className="drop-shadow-[0_0_8px_rgba(0,122,255,0.85)]">
            <path d="M2 2L17 9L10 11L8 18L2 2Z" stroke="#ffffff" strokeWidth="1.2" />
          </svg>
          <span className="px-1.5 py-0.5 bg-electric text-white font-mono text-[8px] tracking-wider uppercase whitespace-nowrap">
            Artboard
          </span>
        </motion.div>
      </motion.div>
    </motion.div>
  </div>
);

// Tarjeta de proyecto Bento CUADRADA (estilo mesa de trabajo de Photoshop)
const BentoCard = ({ item, onOpen, onHover, onLeave, index = 0, tall = false }) => {
  const isWide = Boolean(item.wide);
  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.035, 0.28), ease: [0.22, 1, 0.36, 1] }}
      onClick={onOpen}
      onMouseEnter={() => onHover("Ver Caso ↗")}
      onMouseLeave={onLeave}
      className={`group card-cursor-none relative rounded-none border border-white/12 bg-surface hover:border-electric transition-all duration-300 hover:shadow-[0_0_0_1px_#007AFF,0_20px_48px_rgba(0,0,0,0.65),0_0_32px_rgba(0,122,255,0.28)] ${
        isWide ? "md:col-span-2" : ""
      } ${tall ? "md:row-span-2" : ""}`}
    >
      <Corners hoverOnly />
      <div
        className={`relative w-full h-full overflow-hidden rounded-none bg-[#07080b] ${
          isWide ? "aspect-[16/7]" : tall ? "aspect-[4/5] md:aspect-auto md:min-h-[420px]" : "aspect-[4/5]"
        }`}
      >
        <img
          src={item.file}
          alt={item.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Destello diagonal sutil */}
        <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-electric/20 to-transparent" />

        {/* Badge superior */}
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-none bg-black/80 backdrop-blur-md border border-white/15 font-mono text-[10px] tracking-wider uppercase text-white">
          {item.format || item.brand}
        </span>

        {/* Mini logo vinculado si existe */}
        {item.logo && (
          <div
            title={`Logo original: ${item.brand}`}
            className={`absolute top-3 right-3 w-10 h-10 rounded-none p-1 shadow-lg border ${
              item.logoBg === "dark" ? "bg-[#0c0d12] border-white/25" : "bg-white border-black/15"
            }`}
          >
            <img src={item.logo} alt={item.brand} className="w-full h-full object-contain" />
          </div>
        )}

        {/* Info inferior */}
        <div className="absolute inset-x-0 bottom-0 pt-10 pb-3.5 px-4 bg-gradient-to-t from-black/95 via-black/70 to-transparent">
          <div className="font-display font-bold text-sm text-white leading-tight">{item.title}</div>
          <div className="text-[11px] text-zinc-300 mt-0.5">{item.sub}</div>
        </div>
      </div>
    </motion.article>
  );
};

/* ---------- App Principal ---------- */

function App() {
  const [navScrolled, setNavScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cursorState, setCursorState] = useState({ active: false, label: "Ver Caso ↗" });
  const [modal, setModal] = useState({ open: false, list: [], index: 0 });
  const [toast, setToast] = useState("");

  // Fondo interactivo del Hero que sigue el cursor
  const bgX = useMotionValue(50);
  const bgY = useMotionValue(40);
  const sBgX = useSpring(bgX, { stiffness: 90, damping: 24 });
  const sBgY = useSpring(bgY, { stiffness: 90, damping: 24 });
  const [spotPos, setSpotPos] = useState({ x: 50, y: 40 });

  useEffect(() => {
    const unsubX = sBgX.on("change", (v) => setSpotPos((p) => ({ ...p, x: v })));
    const unsubY = sBgY.on("change", (v) => setSpotPos((p) => ({ ...p, y: v })));
    return () => { unsubX(); unsubY(); };
  }, []);

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (!modal.open) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") stepModal(1);
      if (e.key === "ArrowLeft") stepModal(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modal]);

  const hoverCard = (label = "Ver Caso ↗") => setCursorState({ active: true, label });
  const leaveCard = () => setCursorState((s) => ({ ...s, active: false }));

  const openModal = (list, index) => {
    setModal({ open: true, list, index });
    document.body.style.overflow = "hidden";
  };
  const closeModal = () => {
    setModal((m) => ({ ...m, open: false }));
    document.body.style.overflow = "";
  };
  const stepModal = (dir) => {
    setModal((m) => ({
      ...m,
      index: (m.index + dir + m.list.length) % m.list.length
    }));
  };

  const copyText = async (val) => {
    try {
      await navigator.clipboard.writeText(val);
      setToast(`Copiado: ${val}`);
    } catch {
      setToast(`Copia manual: ${val}`);
    }
    setTimeout(() => setToast(""), 2400);
  };

  const currentItem = modal.open ? modal.list[modal.index] : null;

  const getLogoStageClass = (logo) => {
    const mode = logo.autoBg;
    if (mode === "dark") return "bg-gradient-to-br from-[#141824] to-[#06070a]";
    if (mode === "cream") return "bg-gradient-to-br from-[#f6f1e6] to-[#e4dac5]";
    return "bg-gradient-to-br from-white to-[#e6ebf2]";
  };

  const navItems = [
    ["Sobre mí", "#sobre-mi"],
    ["Marcas", "#marcas"],
    ["Menús", "#menus"],
    ["Ropa", "#ropa"],
    ["Avisos", "#avisos"],
    ["Otros", "#otros"],
    ["Logos", "#logos"],
    ["Web & IA", "#web-ia"]
  ];

  return (
    <div className="relative min-h-screen bg-obsidian text-white overflow-x-clip">
      <CustomCursor active={cursorState.active} label={cursorState.label} />
      <GhostDesignerCursor />

      {/* Textos gigantes muy opacos moviéndose al fondo */}
      <div className="fixed inset-x-0 top-[20vh] z-0 pointer-events-none overflow-hidden select-none opacity-[0.032]">
        <div className="flex gap-20 whitespace-nowrap w-max animate-marquee-l font-display font-black text-[12vw] tracking-tighter">
          <span>YJSTUDIO</span><span>PORTAFOLIO</span><span>DESIGN</span><span>BRANDING</span><span>WEB &amp; IA</span>
          <span>YJSTUDIO</span><span>PORTAFOLIO</span><span>DESIGN</span><span>BRANDING</span><span>WEB &amp; IA</span>
        </div>
      </div>
      <div className="fixed inset-x-0 bottom-[14vh] z-0 pointer-events-none overflow-hidden select-none opacity-[0.03]">
        <div className="flex gap-20 whitespace-nowrap w-max animate-marquee-r font-display font-black text-[11vw] tracking-tighter" style={{ WebkitTextStroke: "2px #007AFF", color: "transparent" }}>
          <span>CREATIVE STUDIO</span><span>LOGOTIPOS</span><span>TEXTILES</span><span>REDES SOCIALES</span>
          <span>CREATIVE STUDIO</span><span>LOGOTIPOS</span><span>TEXTILES</span><span>REDES SOCIALES</span>
        </div>
      </div>

      {/* Navbar */}
      <header
        className={`fixed top-0 inset-x-0 z-50 px-5 sm:px-8 py-4 flex items-center justify-between transition-all duration-300 ${
          navScrolled ? "bg-obsidian/85 backdrop-blur-xl border-b border-white/10" : "bg-transparent"
        }`}
      >
        <a href="#inicio" className="flex items-center">
          <img
            src="assets/brand/yjstudio-white.png"
            alt="yjstudio"
            className="h-6 sm:h-7 w-auto drop-shadow-[0_0_16px_rgba(0,122,255,0.45)]"
          />
        </a>

        <nav className="hidden lg:flex items-center gap-5 text-[13px] font-medium text-zinc-400">
          {navItems.map(([label, href]) => (
            <a key={href} href={href} className="hover:text-white transition-colors">{label}</a>
          ))}
          <a
            href="#contacto"
            className="px-4 py-2 rounded-full bg-electric hover:bg-electricLight text-white font-semibold transition-all shadow-[0_0_20px_rgba(0,122,255,0.45)]"
          >
            Cotizar ↗
          </a>
        </nav>

        <button
          onClick={() => setMenuOpen((o) => !o)}
          className="lg:hidden flex flex-col gap-1.5 p-2"
          aria-label="Menú"
        >
          <span className="w-6 h-0.5 bg-white rounded" />
          <span className="w-6 h-0.5 bg-white rounded" />
          <span className="w-6 h-0.5 bg-white rounded" />
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed top-[66px] inset-x-4 z-50 lg:hidden rounded-2xl bg-[#11131a]/95 backdrop-blur-xl border border-white/10 p-5 flex flex-col gap-3"
          >
            {navItems.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)} className="text-zinc-200 font-medium py-1">
                {label}
              </a>
            ))}
            <a href="#contacto" onClick={() => setMenuOpen(false)} className="mt-1 text-center py-2.5 rounded-full bg-electric text-white font-semibold">
              Cotizar ↗
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== HERO ==================== */}
      <section
        id="inicio"
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          bgX.set(((e.clientX - r.left) / r.width) * 100);
          bgY.set(((e.clientY - r.top) / r.height) * 100);
        }}
        className="relative min-h-screen flex flex-col justify-between pt-28 pb-10 overflow-hidden tech-grid"
      >
        {/* Fondo interactivo que sigue el cursor */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(640px circle at ${spotPos.x}% ${spotPos.y}%, rgba(0,122,255,0.22), transparent 55%)`
          }}
        />

        {/* Iconos 3D flotantes (decoración de mi marca) */}
        <img src="assets/brand/icon-ps.png" alt="" className="float-soft pointer-events-none hidden sm:block absolute top-24 right-[6%] w-16 opacity-90 drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)]" />
        <img src="assets/brand/icon-pen.png" alt="" className="float-soft-d1 pointer-events-none hidden lg:block absolute top-32 left-[4%] w-14 opacity-85 drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)]" />
        <img src="assets/brand/icon-ai-chip.png" alt="" className="float-soft-d2 pointer-events-none hidden sm:block absolute bottom-24 right-[5%] w-14 opacity-85 drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)]" />
        <img src="assets/brand/icon-camera.png" alt="" className="float-soft-d1 pointer-events-none hidden lg:block absolute bottom-28 left-[45%] w-12 opacity-65" />

        <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 my-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
            {/* Izquierda: Palabra Portafolio horizontal completa */}
            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex flex-wrap items-center gap-3 mb-7"
              >
                <span className="px-3.5 py-1 rounded-full bg-electric font-mono text-xs font-bold tracking-wider shadow-[0_0_24px_rgba(0,122,255,0.6)]">
                  2026
                </span>
                <span className="font-mono text-[11px] tracking-[0.14em] text-zinc-400 uppercase">
                  Cumaná, Sucre · Venezuela
                </span>
                <span className="font-mono text-[10px] px-2.5 py-1 rounded border border-electric/45 bg-electric/10 text-electricLight">
                  ⌘T TRANSFORM
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative inline-block px-4 sm:px-6 pt-5 pb-3 border border-electric/50 bg-electric/[0.04] mb-7"
              >
                <Corners />
                <span className="absolute -top-5 left-0 font-mono text-[10px] tracking-[0.14em] text-electricLight">
                  LAYER_01 · YJSTUDIO_PORTAFOLIO.PSD
                </span>
                <h1 className="font-display font-black tracking-[-0.045em] leading-none whitespace-nowrap text-[clamp(2.8rem,7.8vw,7rem)]">
                  <span className="bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent">Porta</span>
                  <span className="script-accent text-[1.48em] -mx-[0.04em] translate-y-[0.08em]">f</span>
                  <span className="bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent">olio</span>
                  <sup className="text-electricLight text-[0.18em] font-sans ml-1 align-super">®</sup>
                </h1>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16 }}
                className="space-y-4 max-w-xl"
              >
                <p className="text-sm font-mono uppercase tracking-[0.12em] text-zinc-400">
                  Diseño ejecutado por <span className="text-white font-bold">Jesús A. Medina M.</span> ·{" "}
                  <a href="https://www.instagram.com/yjstudio.smm/" target="_blank" rel="noopener" className="text-electricLight hover:underline">
                    @yjstudio.smm
                  </a>
                </p>
                <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
                  Casi <strong className="text-white">7 años</strong> creando marcas, piezas para redes, menús, ropa sublimada, avisos y experiencias web con{" "}
                  <strong className="text-white">Inteligencia Artificial</strong>.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <MagneticButton
                    href="#marcas"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-electric hover:bg-electricLight text-white font-semibold text-sm shadow-[0_12px_34px_rgba(0,122,255,0.42)] transition-colors"
                  >
                    Explorar Proyectos <span>↓</span>
                  </MagneticButton>
                  <MagneticButton
                    href="https://www.instagram.com/yjstudio.smm/"
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/15 bg-white/[0.03] hover:border-electric hover:bg-electric/10 text-white font-semibold text-sm transition-colors"
                  >
                    Instagram @yjstudio.smm ↗
                  </MagneticButton>
                </div>
              </motion.div>
            </div>

            {/* Derecha: Tu retrato circular azul preferido */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-4 flex flex-col items-center relative"
            >
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full p-2 border border-electric/50 shadow-[0_0_80px_rgba(0,122,255,0.38)] bg-gradient-to-br from-electric/25 via-transparent to-transparent">
                <div className="w-full h-full rounded-full overflow-hidden border-2 border-electric/70 bg-black">
                  <img
                    src="assets/brand/about-portrait.png"
                    alt="Jesús Antonio Medina Muñoz - YJstudio"
                    className="w-full h-full object-cover scale-[1.04]"
                  />
                </div>
                <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0f1118]/90 backdrop-blur-md border border-white/15 text-xs font-medium shadow-xl">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
                  Disponible para proyectos
                </span>
              </div>

              {/* Mini panel flotante estilo Photoshop */}
              <div className="hidden sm:block mt-8 w-52 rounded-xl bg-[#12141c]/90 backdrop-blur-md border border-white/12 overflow-hidden shadow-2xl text-[11px]">
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/[0.05] border-b border-white/10">
                  <span className="w-2 h-2 rounded-full bg-white/30" />
                  <span className="w-2 h-2 rounded-full bg-white/30" />
                  <span className="w-2 h-2 rounded-full bg-white/30" />
                  <span className="ml-auto font-mono text-[9px] text-zinc-400 tracking-widest">TOOLS</span>
                </div>
                <div className="p-1.5 space-y-0.5 font-mono text-[10px]">
                  <div className="flex items-center gap-2 px-2 py-1 rounded text-zinc-300"><kbd className="bg-white/10 px-1.5 rounded text-white">P</kbd> Pen Tool</div>
                  <div className="flex items-center gap-2 px-2 py-1 rounded text-zinc-300"><kbd className="bg-white/10 px-1.5 rounded text-white">T</kbd> Type Tool</div>
                  <div className="flex items-center gap-2 px-2 py-1 rounded bg-electric/25 text-white"><kbd className="bg-electric px-1.5 rounded">AI</kbd> Generative Design</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 pt-6 border-t border-white/10 flex flex-wrap justify-between gap-2 font-mono text-[10px] tracking-[0.14em] text-zinc-400 uppercase">
          <span>✦ Turns ideas / into composition</span>
          <span>0424-8188581 · yjstudiosmm@gmail.com</span>
        </div>
      </section>

      {/* ==================== MARQUEE SERVICIOS ==================== */}
      <div className="relative z-20 bg-electric py-3.5 overflow-hidden border-y border-white/20 -rotate-[0.6deg] scale-[1.01] shadow-[0_14px_40px_rgba(0,122,255,0.35)]">
        <div className="flex items-center gap-8 whitespace-nowrap w-max animate-marquee-fast font-display font-black text-sm sm:text-base tracking-[0.1em] uppercase">
          {[...DATA.services, ...DATA.services].map((s, i) => (
            <span key={i} className="inline-flex items-center gap-8">
              <span>{s}</span>
              <i className="not-italic opacity-70">✦</i>
            </span>
          ))}
        </div>
      </div>

      {/* ==================== 01 // PERFIL ==================== */}
      <section id="sobre-mi" className="relative z-10 py-20 sm:py-28">
        <img src="assets/brand/icon-canva.png" alt="" className="float-soft pointer-events-none hidden md:block absolute top-14 right-[5%] w-14 opacity-80" />
        <img src="assets/brand/icon-sparkle.png" alt="" className="float-soft-d2 pointer-events-none hidden md:block absolute bottom-10 left-[3%] w-12 opacity-75" />

        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeader
            index="01 // PERFIL · ARTBOARD_01"
            titleParts={<>De<span className="script-accent text-[1.4em]">t</span>rás de <span className="text-electricLight">YJstudio</span></>}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Bio con la foto anterior usada muy sutilmente de fondo */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="lg:col-span-7 relative rounded-3xl border border-white/10 bg-surface p-7 sm:p-10 overflow-hidden"
            >
              <img
                src="assets/brand/hero-portrait.jpg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-full w-1/2 object-cover object-top opacity-[0.09] [mask-image:linear-gradient(to_left,black,transparent)]"
              />
              <div className="relative z-10">
                <span className="font-mono text-[10px] tracking-[0.16em] text-electricLight uppercase">Jesús Antonio Medina Muñoz</span>
                <h3 className="font-display font-black text-2xl sm:text-3xl mt-1 mb-4">
                  Diseñador Gráfico &amp; Creador Digital
                </h3>
                <p className="text-zinc-300 text-sm sm:text-[15px] leading-relaxed mb-4">
                  Soy <strong className="text-white">venezolano nacido en 1994</strong> (32 años), orgulloso <strong className="text-white">padre de familia</strong> y radicado en <strong className="text-white">Cumaná, estado Sucre</strong>. Con <strong className="text-white">casi 7 años de experiencia</strong>, ayudo a marcas y comercios a destacar tanto en redes sociales como en impresión física: flyers, carruseles, menús, ropa sublimada, avisos gran formato y <strong className="text-white">más de 40 logotipos</strong>.
                </p>
                <p className="text-zinc-300 text-sm sm:text-[15px] leading-relaxed mb-7">
                  Hoy integro <strong className="text-white">Inteligencia Artificial y desarrollo web</strong> para construir catálogos interactivos, menús digitales, listas de bodas y herramientas prácticas para negocios reales.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    ["~7", "Años de exp."],
                    ["40+", "Logotipos"],
                    ["13", "Servicios"],
                    ["IA+", "Diseño & Web"]
                  ].map(([n, l]) => (
                    <div key={l} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-center">
                      <div className="font-display font-black text-2xl sm:text-3xl text-electricLight">{n}</div>
                      <div className="text-[11px] text-zinc-400 mt-1">{l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Servicios & Herramientas (limpio, sin íconos 3D adentro) */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.08 }}
              className="lg:col-span-5 relative rounded-3xl border border-white/10 bg-surface p-7 sm:p-9"
            >
              <span className="absolute top-5 right-6 font-mono text-[10px] text-zinc-600">X:1080 Y:1350</span>
              <h3 className="font-display font-bold text-xl mb-1">Lo que <span className="script-accent text-[1.4em]">r</span>ealizo</h3>
              <div className="flex flex-wrap gap-2 mt-4 mb-7">
                {DATA.services.map((s) => (
                  <span key={s} className="px-3 py-1.5 rounded-full text-xs border border-white/10 bg-white/[0.03] text-zinc-200 hover:border-electric transition-colors">
                    {s}
                  </span>
                ))}
              </div>
              <div className="h-px bg-white/10 mb-6" />
              <h3 className="font-display font-bold text-xl mb-3">Herramientas &amp; Stack <span className="script-accent text-[1.35em]">IA</span></h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5">
                {DATA.tools.map((t) => (
                  <div key={t.name} className="flex items-center gap-2.5 px-3 py-2 rounded-xl border border-white/10 bg-white/[0.025] text-xs font-medium text-zinc-200">
                    <span className="w-6 h-6 rounded-md bg-electric/15 border border-electric/45 text-electricLight font-mono text-[10px] font-bold grid place-items-center shrink-0">
                      {t.badge}
                    </span>
                    <span>{t.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Cinta secundaria de herramientas */}
      <div className="relative z-10 py-4 border-y border-white/10 bg-white/[0.015] overflow-hidden">
        <div className="flex items-center gap-10 whitespace-nowrap w-max animate-marquee-r font-mono text-xs tracking-[0.2em] uppercase text-zinc-400">
          {[...DATA.tools, ...DATA.tools, ...DATA.tools].map((t, i) => (
            <span key={i} className="inline-flex items-center gap-10">
              <span className="hover:text-electricLight transition-colors">{t.name}</span>
              <span className="text-electric">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* ==================== 02 // MARCAS DESTACADAS (TODAS ABIERTAS) ==================== */}
      <section id="marcas" className="relative z-10 py-20 sm:py-28">
        <img src="assets/brand/icon-palette.png" alt="" className="float-soft pointer-events-none hidden md:block absolute top-14 right-[4%] w-16 opacity-80" />
        <img src="assets/brand/icon-crop.png" alt="" className="float-soft-d1 pointer-events-none hidden md:block absolute top-[45%] left-[2%] w-12 opacity-65" />

        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeader
            index="02 // REDES SOCIALES & IDENTIDAD"
            titleParts={<>Marcas Des<span className="script-accent text-[1.4em]">t</span>acadas</>}
            desc="Todo abierto y visible en cuadrículas Bento asimétricas, priorizando Tu Tienda Móvil, Ohana Pizzas, Market Valero y La Subestación."
          />

          <div className="flex flex-wrap gap-2 mb-10">
            {DATA.brands.map((b) => (
              <a
                key={b.id}
                href={`#brand-${b.id}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold border border-white/10 bg-white/[0.03] text-zinc-300 hover:border-electric hover:bg-electric/15 hover:text-white transition-all"
              >
                {b.priority && <span className="text-amber-400">★</span>}
                {b.name}
              </a>
            ))}
          </div>

          <div className="space-y-8">
            {DATA.brands.map((brand) => {
              const list = brand.works.map((w) => ({
                ...w,
                brand: brand.name,
                logo: brand.logo || null,
                logoBg: brand.logoBg || "light"
              }));
              return (
                <div
                  key={brand.id}
                  id={`brand-${brand.id}`}
                  className={`scroll-mt-24 rounded-3xl border p-6 sm:p-8 ${
                    brand.priority
                      ? "border-electric/35 bg-gradient-to-b from-electric/[0.06] to-surface/90"
                      : "border-white/10 bg-surface/85"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-white/10">
                    <div className="flex items-center gap-4">
                      {brand.logo && (
                        <div className={`w-16 h-16 rounded-2xl p-1.5 shrink-0 ${brand.logoBg === "dark" ? "bg-[#0c0d12] border border-white/15" : "bg-white"}`}>
                          <img src={brand.logo} alt={brand.name} className="w-full h-full object-contain rounded-lg" />
                        </div>
                      )}
                      <div>
                        <h3 className="font-display font-black text-2xl sm:text-3xl tracking-tight">
                          {brand.priority && <span className="text-amber-400 text-xl mr-2">★</span>}
                          {brand.name}
                        </h3>
                        <p className="font-mono text-[11px] text-electricLight mt-0.5">{brand.handle}</p>
                        <p className="text-sm text-zinc-400 mt-1 max-w-2xl">{brand.desc}</p>
                      </div>
                    </div>
                    {brand.extUrl && (
                      <a
                        href={brand.extUrl}
                        target="_blank"
                        rel="noopener"
                        className="self-start sm:self-center shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-electric/50 bg-electric/15 hover:bg-electric text-white text-xs font-semibold transition-all"
                      >
                        {brand.extLabel} ↗
                      </a>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {list.map((w, i) => (
                      <BentoCard
                        key={w.file + i}
                        item={w}
                        index={i}
                        onHover={hoverCard}
                        onLeave={leaveCard}
                        onOpen={() => openModal(list, i)}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== 03 // MENÚS ==================== */}
      <section id="menus" className="relative z-10 py-16 sm:py-22">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeader
            index="03 // CARTA & EDITORIAL"
            titleParts={<>Menús <span className="script-accent text-[1.45em]">F</span>ísicos &amp; Digitales</>}
            desc="Todos los menús reunidos en un solo lugar: La Negra, Ohana Pizzas, La Subestación, Sabor Chiclayano, Moto Burger, El Punto Criollo, ES Grill y Food Map."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DATA.menus.map((item, i) => (
              <BentoCard key={item.file} item={item} index={i} onHover={hoverCard} onLeave={leaveCard} onOpen={() => openModal(DATA.menus, i)} />
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 04 // ROPA & PRENDAS ==================== */}
      <section id="ropa" className="relative z-10 py-16 sm:py-22">
        <img src="assets/brand/icon-gallery.png" alt="" className="float-soft-d1 pointer-events-none hidden md:block absolute top-10 right-[5%] w-14 opacity-75" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeader
            index="04 // TEXTILES & SUBLIMACIÓN"
            titleParts={<>Ropa &amp; <span className="script-accent text-[1.45em]">P</span>rendas</>}
            desc="Uniformes deportivos, franelas full print, promociones estudiantiles y mockups listos para producción."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DATA.ropa.map((item, i) => (
              <BentoCard key={item.file} item={item} index={i} onHover={hoverCard} onLeave={leaveCard} onOpen={() => openModal(DATA.ropa, i)} />
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 05 // AVISOS & EXTERIOR ==================== */}
      <section id="avisos" className="relative z-10 py-16 sm:py-22">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeader
            index="05 // GRAN FORMATO & IMPRESIÓN"
            titleParts={<>Avisos &amp; <span className="script-accent text-[1.45em]">E</span>xterior</>}
            desc="Pendones verticales, banderines, impresión en lona, stickers por m² y murales decorativos en vinil."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DATA.avisos.map((item, i) => (
              <BentoCard key={item.file} item={item} index={i} onHover={hoverCard} onLeave={leaveCard} onOpen={() => openModal(DATA.avisos, i)} />
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 06 // OTROS TRABAJOS, FLYERS & EVENTOS ==================== */}
      <section id="otros" className="relative z-10 py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeader
            index="06 // FLYERS, EVENTOS & VARIEDAD COMERCIAL"
            titleParts={<>Otros <span className="script-accent text-[1.45em]">T</span>rabajos</>}
            desc="Amplia colección de flyers, invitaciones, carruseles y campañas comerciales — incluyendo El Castillo de la Pizza, Punto Fresco, UNEFM Games y DKIG Auto Parts."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DATA.otros.map((item, i) => (
              <BentoCard key={item.file + i} item={item} index={i} onHover={hoverCard} onLeave={leaveCard} onOpen={() => openModal(DATA.otros, i)} />
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 07 // LOGOTIPOS PREMIUM ==================== */}
      <section id="logos" className="relative z-10 py-20 sm:py-28">
        <img src="assets/brand/icon-brain.png" alt="" className="float-soft-d2 pointer-events-none hidden md:block absolute top-14 right-[5%] w-14 opacity-75" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeader
            index="07 // IDENTIDAD DE MARCA"
            titleParts={<>Logo<span className="script-accent text-[1.4em]">t</span>ipos Originales</>}
            desc="Más de 40 logotipos creados desde cero. Aquí tienes 22 destacados con contraste optimizado y encuadre de diseñador."
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {DATA.logos.map((l, i) => {
              const lbList = DATA.logos.map((x) => ({
                file: x.file,
                brand: "LOGOTIPO ORIGINAL · YJSTUDIO",
                title: x.name,
                sub: x.matched ? `${x.category} · ${x.matchedNote}` : x.category
              }));
              return (
                <motion.article
                  key={l.name}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ delay: Math.min(i * 0.025, 0.25) }}
                  onClick={() => openModal(lbList, i)}
                  onMouseEnter={() => hoverCard("Ver Logo ↗")}
                  onMouseLeave={leaveCard}
                  className="group card-cursor-none relative rounded-none border border-white/12 bg-gradient-to-b from-[#161923] to-[#0b0d12] p-3 hover:border-electric transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_0_1px_#007AFF,0_16px_36px_rgba(0,0,0,0.6),0_0_26px_rgba(0,122,255,0.22)]"
                >
                  <Corners hoverOnly />
                  <div className="flex items-center justify-between mb-2 font-mono text-[9px] text-zinc-500">
                    <span>{String(i + 1).padStart(2, "0")} / 22</span>
                    {l.matched && <span className="px-1.5 py-0.5 rounded-none bg-electric/15 border border-electric/45 text-electricLight font-bold">En piezas</span>}
                  </div>
                  <div className={`aspect-square rounded-none p-3 flex items-center justify-center overflow-hidden ${getLogoStageClass(l)}`}>
                    <img src={l.file} alt={l.name} loading="lazy" className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105" />
                  </div>
                  <div className="mt-2.5">
                    <div className="font-display font-bold text-xs text-white truncate">{l.name}</div>
                    <div className="text-[11px] text-zinc-400 truncate">{l.category}</div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== 08 // WEB & IA ==================== */}
      <section id="web-ia" className="relative z-10 py-20 sm:py-28">
        <img src="assets/brand/icon-gemini.png" alt="" className="float-soft pointer-events-none hidden md:block absolute top-10 right-[6%] w-14 opacity-85" />
        <img src="assets/brand/icon-ia-grad.png" alt="" className="float-soft-d1 pointer-events-none hidden md:block absolute bottom-10 left-[4%] w-14 opacity-85" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="relative rounded-3xl border border-electric/40 bg-gradient-to-br from-[#101626] via-[#0b0d14] to-[#08090d] p-7 sm:p-12 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
            <Corners />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7">
                <span className="font-mono text-[11px] tracking-[0.18em] text-electricLight uppercase">08 // DESARROLLO WEB &amp; IA</span>
                <h2 className="font-display font-black text-3xl sm:text-5xl mt-3 mb-4 leading-[1.05]">
                  Diseño que cobra <span className="script-accent text-[1.45em]">v</span>ida en código
                </h2>
                <p className="text-zinc-300 max-w-xl mb-7">
                  Páginas web, catálogos interactivos, menús digitales, listas de bodas y sistemas prácticos para negocios integrando Inteligencia Artificial.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {[
                    ["🌐", "Páginas Web", "Landing pages rápidas y adaptadas a móvil."],
                    ["📋", "Catálogos & Menús", "Listos para compartir por WhatsApp e IG."],
                    ["📦", "Apps de Negocio", "Inventarios y control a medida."],
                    ["💍", "Listas de Bodas", "Páginas elegantes para eventos."]
                  ].map(([ic, t, d]) => (
                    <div key={t} className="flex gap-3 p-4 rounded-2xl border border-white/10 bg-white/[0.03]">
                      <span className="text-xl">{ic}</span>
                      <div>
                        <div className="font-bold text-sm">{t}</div>
                        <div className="text-xs text-zinc-400 mt-0.5">{d}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-black/50 p-5 sm:p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10px] tracking-[0.15em] text-zinc-400">PROYECTOS EN LÍNEA</span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-electric/15 border border-electric/45 text-electricLight">
                    6 Activos
                  </span>
                </div>
                <div className="space-y-2.5">
                  {DATA.externalLinks.map((lnk) => (
                    <a
                      key={lnk.id}
                      href={lnk.url}
                      target="_blank"
                      rel="noopener"
                      className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-white/10 bg-white/[0.03] hover:border-electric hover:bg-electric/10 hover:translate-x-1 transition-all"
                    >
                      <div className="min-w-0">
                        <div className="font-bold text-sm truncate">
                          {lnk.brand} <span className="text-electricLight">· {lnk.type}</span>
                        </div>
                        <div className="text-[11px] text-zinc-400 truncate">{lnk.note}</div>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] px-2.5 py-1 rounded-full bg-electric/15 text-electricLight border border-electric/40">
                        Abrir ↗
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FOOTER MINIMALISTA DE ALTO IMPACTO ==================== */}
      <footer id="contacto" className="relative z-10 border-t border-white/10 bg-[#06070a] pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <img src="assets/brand/yjstudio-white.png" alt="YJstudio" className="h-9 mx-auto mb-5" />
            <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-none mb-4">
              Trabajemos <span className="script-accent text-[1.4em]">j</span>untos
            </h2>
            <p className="text-zinc-400 max-w-lg mx-auto text-sm sm:text-base">
              Cumaná, estado Sucre, Venezuela · Disponible para proyectos locales y remotos.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto mb-14">
            <MagneticButton
              href="https://wa.me/584248188581?text=Hola%20Jes%C3%BAs%20(YJstudio)%2C%20vi%20tu%20portafolio%20y%20quiero%20cotizar."
              target="_blank"
              rel="noopener"
              className="flex flex-col items-center gap-1 p-6 rounded-2xl bg-electric hover:bg-electricLight text-white shadow-[0_14px_40px_rgba(0,122,255,0.42)] transition-colors"
            >
              <span className="font-mono text-[10px] tracking-[0.15em] opacity-80">WHATSAPP</span>
              <span className="font-display font-bold text-lg">0424-8188581</span>
              <span className="text-xs opacity-90">Escribir ahora ↗</span>
            </MagneticButton>

            <a
              href="https://www.instagram.com/yjstudio.smm/"
              target="_blank"
              rel="noopener"
              className="flex flex-col items-center gap-1 p-6 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-electric transition-all"
            >
              <span className="font-mono text-[10px] tracking-[0.15em] text-zinc-400">INSTAGRAM</span>
              <span className="font-display font-bold text-lg">@yjstudio.smm</span>
              <span className="text-xs text-electricLight">Seguir ↗</span>
            </a>

            <button
              onClick={() => copyText("yjstudiosmm@gmail.com")}
              className="flex flex-col items-center gap-1 p-6 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-electric transition-all"
            >
              <span className="font-mono text-[10px] tracking-[0.15em] text-zinc-400">CORREO</span>
              <span className="font-display font-bold text-base break-all">yjstudiosmm@gmail.com</span>
              <span className="text-xs text-electricLight">Clic para copiar ⧉</span>
            </button>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-500">
            <div className="flex items-center gap-3">
              <img src="assets/brand/yj-mark-white.png" alt="YJ" className="h-5" />
              <span>© 2026 <strong className="text-zinc-300">YJstudio</strong> — Jesús Antonio Medina Muñoz</span>
            </div>
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase">Diseño Gráfico · Identidad · Web &amp; IA</span>
          </div>
        </div>
      </footer>

      {/* ==================== MODAL DETALLADO (FRAMER MOTION) ==================== */}
      <AnimatePresence>
        {modal.open && currentItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
          >
            <div onClick={closeModal} className="absolute inset-0 bg-black/90 backdrop-blur-xl" />

            <button
              onClick={closeModal}
              aria-label="Cerrar"
              className="fixed top-5 right-5 z-[110] w-11 h-11 rounded-full bg-surface border border-white/20 hover:bg-electric text-white grid place-items-center transition-colors"
            >
              ✕
            </button>
            {modal.list.length > 1 && (
              <>
                <button
                  onClick={() => stepModal(-1)}
                  aria-label="Anterior"
                  className="fixed left-4 top-1/2 -translate-y-1/2 z-[110] w-11 h-11 rounded-full bg-surface border border-white/20 hover:bg-electric text-white text-2xl grid place-items-center transition-colors"
                >
                  ‹
                </button>
                <button
                  onClick={() => stepModal(1)}
                  aria-label="Siguiente"
                  className="fixed right-4 top-1/2 -translate-y-1/2 z-[110] w-11 h-11 rounded-full bg-surface border border-white/20 hover:bg-electric text-white text-2xl grid place-items-center transition-colors"
                >
                  ›
                </button>
              </>
            )}

            <motion.div
              key={currentItem.file}
              initial={{ opacity: 0, scale: 0.93, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-[105] max-w-5xl w-full max-h-[90vh] bg-[#0f1118] border border-electric rounded-none shadow-[0_30px_90px_rgba(0,0,0,0.85),0_0_40px_rgba(0,122,255,0.28)] flex flex-col"
            >
              <Corners />
              <div className="bg-[#06070a] flex items-center justify-center p-4 sm:p-6 max-h-[68vh] rounded-none">
                <img
                  src={currentItem.file}
                  alt={currentItem.title}
                  className="max-h-[62vh] max-w-full object-contain rounded-none"
                />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-4 border-t border-white/10">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-electricLight uppercase">
                    {currentItem.brand} {currentItem.format ? `· ${currentItem.format}` : ""}
                  </span>
                  <h3 className="font-display font-bold text-lg sm:text-xl mt-0.5">{currentItem.title}</h3>
                  <p className="text-xs sm:text-sm text-zinc-400">{currentItem.sub}</p>
                </div>
                {currentItem.logo && (
                  <div className="flex flex-col items-center gap-1 shrink-0">
                    <span className="font-mono text-[9px] tracking-[0.12em] text-zinc-400">LOGO DE LA MARCA</span>
                    <div className={`w-14 h-14 rounded-xl p-1.5 ${currentItem.logoBg === "dark" ? "bg-[#0c0d12] border border-white/20" : "bg-white"}`}>
                      <img src={currentItem.logo} alt={currentItem.brand} className="w-full h-full object-contain rounded-md" />
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[150] px-5 py-2.5 rounded-full bg-electric text-white text-sm font-semibold shadow-[0_10px_30px_rgba(0,122,255,0.5)]"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
