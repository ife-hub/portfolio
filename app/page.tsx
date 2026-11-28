"use client";

import { useState, useEffect, useRef, type ReactNode, type ReactElement } from "react";

/* ─── Design tokens ─────────────────────────────────────────── */
interface Token {
  primaryContainer: string;
  onPrimary: string;
  surface: string;
  surfaceContainerLowest: string;
  surfaceContainer: string;
  surfaceContainerHigh: string;
  onSurface: string;
  secondary: string;
  outline: string;
  outlineVariant: string;
  surfaceVariant: string;
}

const token: Token = {
  primaryContainer: "#00f0ff",
  onPrimary: "#00363a",
  surface: "#10141a",
  surfaceContainerLowest: "#0a0e14",
  surfaceContainer: "#1c2026",
  surfaceContainerHigh: "#262a31",
  onSurface: "#dfe2eb",
  secondary: "#c1c7d0",
  outline: "#849495",
  outlineVariant: "#3b494b",
  surfaceVariant: "#31353c",
};

/* ─── Fluid sizing helpers (work inline, no media query needed) ─ */
const sectionPad = "clamp(64px, 12vw, 120px) 0";
const h2Size = "clamp(28px, 6vw, 48px)";

/* ─── Global styles injected once ───────────────────────────── */
const GlobalStyles = (): ReactElement => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500&family=Outfit:wght@400;500&display=swap');
    @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }

    body {
      background-color: #0d1117;
      background-image: radial-gradient(circle, #30363d 1px, transparent 1px);
      background-size: 24px 24px;
      color: #dfe2eb;
      font-family: 'Outfit', sans-serif;
      overflow-x: hidden;
    }

    .material-symbols-outlined {
      font-family: 'Material Symbols Outlined';
      font-weight: normal; font-style: normal;
      line-height: 1; letter-spacing: normal; text-transform: none;
      display: inline-block; white-space: nowrap;
      font-feature-settings: 'liga';
      -webkit-font-smoothing: antialiased;
    }

    .font-display  { font-family: 'Syne', sans-serif; }
    .font-headline { font-family: 'Syne', sans-serif; }
    .font-mono     { font-family: 'JetBrains Mono', monospace; }
    .font-body     { font-family: 'Outfit', sans-serif; }

    .scan-line {
      width: 100%; height: 2px;
      background: #00f0ff;
      position: absolute; bottom: 0; left: 0;
      transform: scaleX(0); transform-origin: left;
      transition: transform 0.4s ease;
    }
    .project-card:hover .scan-line { transform: scaleX(1); }

    .glow-hover:hover {
      box-shadow: 0 0 15px rgba(0,240,255,0.3);
      border-color: #00f0ff !important;
    }

    /* ── Layout primitives ── */
    .site-main { width: 100%; max-width: 1200px; margin: 0 auto; padding: 0 64px; }

    .grid-12 { display: grid; grid-template-columns: repeat(12, 1fr); gap: 24px; }
    .span-label     { grid-column: 1 / 5; }
    .span-body      { grid-column: 5 / 13; position: relative; }
    .span-hero-text { grid-column: 1 / 9; }
    .span-hero-art  { grid-column: 9 / 13; display: flex; align-items: center; justify-content: center; opacity: 0.4; }

    .stack-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; }

    .hero {
      min-height: 100vh; min-height: 100svh;
      display: flex; flex-direction: column; justify-content: center;
      padding-top: 96px;
    }
    .hero-badge {
      display: inline-flex; align-items: center; gap: 8px; margin-bottom: 16px;
      font-family: 'JetBrains Mono', monospace; font-size: 14px; color: #00f0ff;
    }
    .hero-badge > span:first-child { flex-shrink: 0; }
    .hero-title {
      font-family: 'Syne', sans-serif;
      font-size: clamp(26px, 6vw, 80px);
      font-weight: 800; line-height: 1.1; letter-spacing: -0.02em;
      color: #00f0ff; text-transform: uppercase; margin-bottom: 24px;
      overflow-wrap: anywhere;
    }
    .hero-sub {
      font-family: 'Syne', sans-serif;
      font-size: clamp(24px, 5vw, 48px);
      font-weight: 700; line-height: 1.2; color: #dfe2eb; margin-bottom: 32px;
    }

    .section-label {
      font-family: 'JetBrains Mono', monospace;
      font-size: 12px; letter-spacing: 0.1em; font-weight: 500;
      color: #00f0ff; margin-bottom: 32px;
    }

    .exp-item { padding-left: 40px; position: relative; }
    .exp-company {
      font-family: 'Syne', sans-serif;
      font-size: clamp(22px, 5vw, 32px);
      font-weight: 600; color: #dfe2eb;
    }

    .contact-actions { display: flex; justify-content: center; gap: 24px; flex-wrap: wrap; }

    .footer-inner {
      max-width: 1200px; margin: 0 auto; padding: 24px 64px;
      display: flex; justify-content: space-between; align-items: center;
      flex-wrap: wrap; gap: 16px; opacity: 0.8;
    }

    /* ── Nav ── */
    .nav-inner {
      max-width: 1200px; margin: 0 auto; padding: 16px 64px;
      display: flex; justify-content: space-between; align-items: center; gap: 16px;
    }
    .nav-brand {
      font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 700;
      color: #00f0ff; letter-spacing: -0.02em; white-space: nowrap;
    }
    .nav-desktop { display: flex; gap: 32px; align-items: center; }
    .nav-toggle {
      display: none; width: 44px; height: 44px; flex-shrink: 0;
      align-items: center; justify-content: center;
      background: none; border: 1px solid #3b494b; color: #00f0ff; cursor: pointer;
    }
    .nav-mobile-panel {
      display: none;
      padding: 0 20px 20px;
      max-height: calc(100vh - 64px); overflow-y: auto;
    }

    .nav-link {
      font-family: 'JetBrains Mono', monospace;
      font-size: 12px; letter-spacing: 0.1em; font-weight: 500;
      text-decoration: none; padding-bottom: 4px;
      color: #c1c7d0; transition: color 0.3s;
      background: none; border: none; cursor: pointer;
    }
    .nav-link:hover, .nav-link.active { color: #00f0ff; border-bottom: 2px solid #00f0ff; }

    .nav-mobile-panel .nav-link,
    .nav-mobile-panel .nav-link:hover,
    .nav-mobile-panel .nav-link.active {
      display: block; width: 100%; text-align: left;
      padding: 16px 0; font-size: 13px;
      border-bottom: 1px solid rgba(59,73,75,0.5);
    }

    section[id] { scroll-margin-top: 72px; }

    .btn-primary {
      display: inline-flex; align-items: center; justify-content: center;
      padding: 16px 32px;
      background: #00f0ff; color: #00363a;
      font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 700;
      text-decoration: none; text-transform: uppercase;
      border: 2px solid transparent; cursor: pointer;
      transition: box-shadow 0.3s, border-color 0.3s;
    }
    .btn-primary:hover { box-shadow: 0 0 15px rgba(0,240,255,0.3); border-color: #00f0ff; }

    .btn-outline {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      padding: 16px 32px;
      border: 1px solid #00f0ff; color: #00f0ff;
      font-family: 'JetBrains Mono', monospace; font-size: 12px;
      letter-spacing: 0.1em; text-decoration: none; text-transform: uppercase;
      transition: background 0.3s, color 0.3s;
    }
    .btn-outline:hover { background: #00f0ff; color: #00363a; }

    .btn-outline-dim {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      padding: 16px 32px;
      border: 1px solid #3b494b; color: #c1c7d0;
      font-family: 'JetBrains Mono', monospace; font-size: 12px;
      letter-spacing: 0.1em; text-decoration: none; text-transform: uppercase;
      transition: border-color 0.3s, color 0.3s;
    }
    .btn-outline-dim:hover { border-color: #00f0ff; color: #00f0ff; }

    .tag {
      padding: 4px 12px;
      border: 1px solid #3b494b;
      font-family: 'JetBrains Mono', monospace; font-size: 14px;
      display: inline-flex; align-items: center; gap: 8px;
    }
    .tag-dot { width: 6px; height: 6px; border-radius: 50%; background: #00f0ff; flex-shrink: 0; }

    .timeline-dot-active {
      position: absolute; left: -4px; top: 8px;
      width: 8px; height: 8px; border-radius: 50%;
      background: #00f0ff;
      box-shadow: 0 0 8px #00f0ff;
    }
    .timeline-dot {
      position: absolute; left: -4px; top: 8px;
      width: 8px; height: 8px; border-radius: 50%;
      background: #3b494b;
    }

    .ms { font-family: 'Material Symbols Outlined'; font-size: 36px; color: #00f0ff; }

    @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
    .animate-pulse { animation: pulse 2s cubic-bezier(0.4,0,0.6,1) infinite; }

    @keyframes dash {
      to { stroke-dashoffset: -24; }
    }

    /* ── Touch devices: no hover, no cursor ── */
    @media (hover: none) {
      .hover-hint  { display: none !important; }
      .cursor-glow { display: none !important; }
    }

    /* ── Tablet: tighter gutters ── */
    @media (max-width: 1024px) {
      .site-main, .nav-inner, .footer-inner { padding-left: 32px; padding-right: 32px; }
    }

    /* ── Nav collapses to hamburger before it can overflow ── */
    @media (max-width: 960px) {
      .nav-desktop { display: none; }
      .nav-toggle  { display: inline-flex; }
      .nav-mobile-panel { display: block; }
    }

    /* ── Mobile ── */
    @media (max-width: 768px) {
      .site-main, .nav-inner, .footer-inner { padding-left: 20px; padding-right: 20px; }
      .nav-inner { padding-top: 10px; padding-bottom: 10px; }
      .nav-brand { font-size: 16px; }

      .hide-mobile { display: none !important; }
      .col-full { grid-column: 1 / -1 !important; }

      .grid-12 { grid-template-columns: 1fr; gap: 0; }
      .span-label, .span-body, .span-hero-text, .span-hero-art { grid-column: 1 / -1; }
      .section-label { margin-bottom: 16px; }

      .stack-cols { grid-template-columns: 1fr; gap: 32px; }

      .hero { padding-top: 88px; padding-bottom: 56px; }
      .hero-badge { font-size: 11px; }
      .btn-primary { padding: 14px 24px; font-size: 16px; }

      .exp-item { padding-left: 28px; }

      .contact-actions { flex-direction: column; align-items: stretch; gap: 16px; }

      .footer-inner { flex-direction: column; text-align: center; }
    }
  `}</style>
);

/* ─── Project Card (video, with placeholder support) ─────────── */
interface ProjectCardVideoProps {
  src: string;
  poster?: string;
  version: string;
  title: string;
  desc: string;
  tags: string[];
  colSpan: number;
  offsetTop?: number;
}

const VideoPlaceholder = (): ReactElement => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 12,
      background: `repeating-linear-gradient(135deg, ${token.surfaceContainerLowest}, ${token.surfaceContainerLowest} 10px, #0d1117 10px, #0d1117 20px)`,
    }}
  >
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" style={{ opacity: 0.6 }}>
      <rect x="2" y="2" width="20" height="20" rx="1" stroke={token.outline} strokeWidth="1.5" strokeDasharray="4 3">
        <animate attributeName="stroke-dashoffset" from="0" to="-14" dur="1.4s" repeatCount="indefinite" />
      </rect>
      <path d="M9 8l6 4-6 4V8z" fill={token.outline} />
    </svg>
    <span
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 11,
        letterSpacing: "0.15em",
        color: token.outline,
        textTransform: "uppercase",
      }}
    >
      Footage pending
    </span>
  </div>
);

const ProjectCardVideo = ({
  src,
  poster,
  version,
  title,
  desc,
  tags,
  colSpan,
  offsetTop,
}: ProjectCardVideoProps): ReactElement => {
  const [engaged, setEngaged] = useState<boolean>(false); // hover, focus, or in view on touch
  const [loaded, setLoaded] = useState<boolean>(false); // video src is only attached after first engagement
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasVideo = Boolean(src);

  // Cloudinary serves a still frame if you swap the extension
  const posterSrc = poster ?? (hasVideo ? src.replace(/\.mp4$/, ".jpg") : undefined);

  // Touch devices have no hover: play the card that is mostly in view instead
  useEffect(() => {
    if (!hasVideo || !window.matchMedia("(hover: none)").matches) return;
    const el = cardRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setEngaged(entry.isIntersecting), {
      threshold: 0.6,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [hasVideo]);

  // Lazy-load on first engagement
  useEffect(() => {
    if (engaged && hasVideo) setLoaded(true);
  }, [engaged, hasVideo]);

  // Play / pause
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (engaged && !reduceMotion) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [engaged, loaded]);

  return (
    <div
      ref={cardRef}
      className="col-full"
      style={{ gridColumn: `span ${colSpan}`, marginTop: offsetTop || 0, minWidth: 0 }}
      tabIndex={0}
      onMouseEnter={() => setEngaged(true)}
      onMouseLeave={() => setEngaged(false)}
      onFocus={() => setEngaged(true)}
      onBlur={() => setEngaged(false)}
    >
      {/* Media */}
      <div
        style={{
          position: "relative",
          aspectRatio: "16/9",
          overflow: "hidden",
          background: token.surfaceContainerLowest,
          border: `1px solid ${engaged ? token.primaryContainer + "88" : token.outlineVariant + "55"}`,
          transition: "border-color 0.3s",
        }}
      >
        {hasVideo ? (
          <video
            ref={videoRef}
            src={loaded ? src : undefined}
            poster={posterSrc}
            muted
            loop
            playsInline
            preload="none"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: engaged ? 1 : 0.75,
              transition: "opacity 0.3s",
            }}
          />
        ) : (
          <VideoPlaceholder />
        )}

        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(16,20,26,0.7) 0%, transparent 40%)",
            pointerEvents: "none",
          }}
        />

        {/* Version badge */}
        <div
          style={{
            position: "absolute",
            top: 12,
            right: 12,
            padding: "4px 8px",
            background: "rgba(10,14,20,0.75)",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 11,
            color: token.primaryContainer,
          }}
        >
          {version}
        </div>

        {/* Play hint, only while idle and only where hover exists */}
        {hasVideo && (
          <div
            className="hover-hint"
            style={{
              position: "absolute",
              bottom: 12,
              left: 12,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              letterSpacing: "0.1em",
              color: token.onSurface,
              opacity: engaged ? 0 : 0.8,
              transition: "opacity 0.3s",
            }}
          >
            ▶ HOVER TO PREVIEW
          </div>
        )}

        {/* Scan line */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "100%",
            height: 2,
            background: token.primaryContainer,
            transform: engaged ? "scaleX(1)" : "scaleX(0)",
            transformOrigin: "left",
            transition: "transform 0.4s ease",
          }}
        />
      </div>

      {/* Info: always visible, so nothing jumps */}
      <div style={{ paddingTop: 20 }}>
        <h3
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "clamp(20px, 4.5vw, 24px)",
            fontWeight: 600,
            color: engaged ? token.primaryContainer : token.onSurface,
            transition: "color 0.3s",
            marginBottom: 8,
            overflowWrap: "anywhere",
          }}
        >
          {title}
        </h3>
        <p
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: 15,
            lineHeight: 1.6,
            color: token.secondary,
            marginBottom: 12,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {desc}
        </p>
        <div
          style={{
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 11,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
          }}
        >
          {tags.map((t, i) => (
            <span
              key={`${t}-${i}`}
              style={{ padding: "2px 8px", border: `1px solid ${token.outlineVariant}`, color: token.outline }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ─── Reusable section label ─────────────────────────────────── */
interface SectionLabelProps {
  children: ReactNode;
}

const SectionLabel = ({ children }: SectionLabelProps): ReactElement => (
  <div className="section-label">{children}</div>
);

/* ─── Nav ────────────────────────────────────────────────────── */
type NavLinkId = "experience" | "projects" | "stack" | "contact";

const Nav = (): ReactElement => {
  const [active, setActive] = useState<NavLinkId>("experience");
  const [open, setOpen] = useState<boolean>(false);
  const links: NavLinkId[] = ["experience", "projects", "stack", "contact"];

  const scrollTo = (id: NavLinkId): void => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActive(id);
    setOpen(false);
  };

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        zIndex: 50,
        background: "rgba(16,20,26,0.92)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: `1px solid ${token.outlineVariant}44`,
      }}
    >
      <div className="nav-inner">
        <span className="nav-brand">ROOT / DEV / ARCHITECT</span>

        {/* Desktop nav */}
        <nav className="nav-desktop" aria-label="Primary">
          {links.map((l) => (
            <button
              key={l}
              onClick={() => scrollTo(l)}
              className={`nav-link${active === l ? " active" : ""}`}
            >
              {l.toUpperCase()}
            </button>
          ))}
          <a
            href="/Odude_Adeife_Oluwadamilola_CV.pdf"
            download
            style={{
              marginLeft: 16,
              padding: "8px 16px",
              border: `1px solid ${token.primaryContainer}`,
              color: token.primaryContainer,
              background: "none",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12,
              letterSpacing: "0.1em",
              cursor: "pointer",
              textDecoration: "none",
              transition: "background 0.2s",
            }}
          >
            DOWNLOAD_CV
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          className="nav-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? (
              <>
                <line x1="5" y1="5" x2="19" y2="19" />
                <line x1="19" y1="5" x2="5" y2="19" />
              </>
            ) : (
              <>
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu panel */}
      {open && (
        <nav id="mobile-menu" className="nav-mobile-panel" aria-label="Mobile">
          {links.map((l) => (
            <button
              key={l}
              onClick={() => scrollTo(l)}
              className={`nav-link${active === l ? " active" : ""}`}
            >
              {l.toUpperCase()}
            </button>
          ))}
          <a
            href="/Odude_Adeife_Oluwadamilola_CV.pdf"
            download
            className="btn-outline"
            style={{ marginTop: 20, width: "100%" }}
          >
            DOWNLOAD_CV
          </a>
        </nav>
      )}
    </header>
  );
};

/* ─── Hero ───────────────────────────────────────────────────── */
const Hero = (): ReactElement => (
  <section className="hero">
    <div className="grid-12">
      <div className="span-hero-text">
        <div className="hero-badge">
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: token.primaryContainer,
            }}
            className="animate-pulse"
          />
          <span>2+ YEARS_EXPERIENCE // STATUS: OPEN_TO_WORK</span>
        </div>

        <h1 className="hero-title">Odude Adeife Oluwadamilola</h1>

        <div className="hero-sub">Full-Stack Developer</div>

        <p
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: 18,
            lineHeight: 1.6,
            color: token.secondary,
            maxWidth: 520,
            marginBottom: 48,
          }}
        >
          Skilled across two ecosystems — JavaScript (React, Next.js, Node.js, Express,
          NestJS) and Java (Spring Boot, Vaadin) — building scalable, production-ready
          applications for fintech, governance, and enterprise platforms across Nigeria.
        </p>

        <div style={{ display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
          <button
            className="btn-primary"
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
          >
            View Projects
          </button>
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "12px 0",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12,
              letterSpacing: "0.1em",
              color: token.secondary,
              transition: "color 0.3s",
            }}
            onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) =>
              (e.currentTarget.style.color = token.primaryContainer)
            }
            onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) =>
              (e.currentTarget.style.color = token.secondary)
            }
          >
            <span>CONTACT ME</span>
            <span className="material-symbols-outlined" style={{ fontSize: 18, color: "inherit" }}>
              terminal
            </span>
          </button>
        </div>
      </div>

      {/* Terminal decoration (hidden on mobile) */}
      <div className="span-hero-art hide-mobile">
        <div
          style={{
            width: "100%",
            aspectRatio: "1/1",
            border: `1px solid ${token.outlineVariant}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(135deg,rgba(0,240,255,0.05),transparent)",
            }}
          />
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 13,
              padding: 32,
              lineHeight: 2,
              color: token.outline,
            }}
          >
            {(
              [
                ["$ sudo systemctl status portfolio", token.outline],
                ["● architect.service - Portfolio Daemon", token.primaryContainer],
                ["  Loaded: loaded (/lib/systemd/…)", token.outline],
                ["  Active: active (running)", "#4ade80"],
                ["  Main PID: 1024 (node)", token.outline],
                ["  Tasks: 12 (limit: 4915)", token.outline],
                ["  Memory: 45.2M", token.outline],
              ] as [string, string][]
            ).map(([text, color], i) => (
              <div key={i} style={{ color }}>
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ─── About ──────────────────────────────────────────────────── */
const About = (): ReactElement => (
  <section
    id="about"
    style={{
      padding: sectionPad,
      borderTop: `1px solid ${token.outlineVariant}33`,
    }}
  >
    <div className="grid-12">
      <div className="span-label">
        <SectionLabel>// 01_BIOGRAPHY</SectionLabel>
      </div>
      <div className="span-body">
        <h2
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: h2Size,
            fontWeight: 700,
            color: token.onSurface,
            marginBottom: 32,
          }}
        >
          Engineering with Precision
        </h2>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
            fontFamily: "'Outfit', sans-serif",
            fontSize: "clamp(16px, 2.4vw, 18px)",
            lineHeight: 1.6,
            color: token.secondary,
          }}
        >
          <p>
            A Covenant University Computer Science graduate and former NYSC lecturer turned
            full-stack developer. I architect RESTful APIs, server-side logic, and
            component-driven UIs with technical ownership and clean code discipline at
            every stage of delivery.
          </p>
          <p>
            Based in Lagos, I've built fintech, governance, and enterprise platforms for
            organizations including <span style={{ color: token.primaryContainer }}>Stanbic IBTC</span>,{" "}
            <span style={{ color: token.primaryContainer }}>Dangote Group</span>,{" "}
            <span style={{ color: token.primaryContainer }}>CSCS</span>, and{" "}
            <span style={{ color: token.primaryContainer }}>RiskTech &amp; Advisory</span>,
            currently as a full-stack developer at{" "}
            <span style={{ color: token.primaryContainer }}>Purplegate Technologies</span> and{" "}
            <span style={{ color: token.primaryContainer }}>Integrated Software Services</span>.
          </p>
        </div>
      </div>
    </div>
  </section>
);

/* ─── Stack ──────────────────────────────────────────────────── */
interface StackGroup {
  label: string;
  items: string[];
}

const stackGroups: StackGroup[] = [
  { label: "Back-end", items: ["Spring Boot", "Node.js", "Nest.js", "Django", "MySQL", "MSSQL", "MongoDB", "MariaDB", "Maven", "Liferay"] },
  { label: "Front-end", items: ["React", "Next.js", "Vaadin", "HTML", "CSS", "JavaScript"] },
];

const Stack = (): ReactElement => (
  <section
    id="stack"
    style={{
      padding: sectionPad,
      borderTop: `1px solid ${token.outlineVariant}33`,
    }}
  >
    <div className="grid-12">
      <div className="span-label">
        <SectionLabel>// 02_TECH_STACK</SectionLabel>
      </div>
      <div className="span-body stack-cols">
        {stackGroups.map(({ label, items }) => (
          <div key={label}>
            <h3
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 13,
                color: token.primaryContainer,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                fontWeight: 500,
                borderBottom: `1px solid ${token.outlineVariant}`,
                paddingBottom: 8,
                marginBottom: 24,
              }}
            >
              {label}
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              {items.map((t) => (
                <span key={t} className="tag">
                  <span className="tag-dot" />
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ─── Projects data ──────────────────────────────────────────── */
// NOTE: every project below is wired up as a video card. Drop an .mp4 into
// /videos and set `src` to switch a card from the "Footage pending" placeholder
// to an autoplaying hover-preview.
interface ProjectItem {
  id: string;
  colSpan: number;
  offsetTop?: number;
  src: string; // leave empty to show the placeholder
  poster?: string;
  version: string;
  title: string;
  desc: string;
  tags: string[];
}

const projectItems: ProjectItem[] = [
  {
    id: "herconomy",
    colSpan: 7,
    src: "https://res.cloudinary.com/gb6p9b7e/video/upload/v1790240860/herconomy.mp4",
    version: "02/2026 — PRESENT",
    title: "Herconomy Admin Dashboard",
    desc: "Frontend for a savings and investment platform, built with Next.js and Tailwind CSS.",
    tags: ["Next.js", "Tailwind CSS"],
  },
  {
    id: "monsera",
    colSpan: 5,
    src: "https://res.cloudinary.com/gb6p9b7e/video/upload/v1790240850/monsera.mp4",
    version: "01/2026 — PRESENT",
    title: "Monsera Admin Dashboard",
    desc: "Role-based credit dashboard for electricity-bill financing across Admin, Aggregator, DisCo, and Finance House roles.",
    tags: ["Next.js", "Tailwind CSS", "PostgreSQL"],
  },
  {
    id: "cscs",
    colSpan: 5,
    src: "",
    version: "07/2026 — PRESENT",
    title: "CSCS Digital Platform",
    desc: "Back-office interfaces for Nigeria's premier Financial Market Infrastructure, handling depository and settlement operations.",
    tags: ["Next.js", "React", "TypeScript"],
  },
  {
    id: "phc-fms",
    colSpan: 7,
    src: "https://res.cloudinary.com/gb6p9b7e/video/upload/v1790598665/phc.mp4",
    version: "10/2026 — PRESENT",
    title: "PHC-FMS",
    desc: "Financial management platform for healthcare institutions across Nigeria, frontend and backend.",
    tags: ["Next.js", "Node.js", "PostgreSQL"],
  },
  {
    id: "mbari-kola",
    colSpan: 7,
    src: "",
    version: "05/2026 — PRESENT",
    title: "Mbari Kola Admin Dashboard",
    desc: "Full-stack platform for a Pan-African cultural club — event management, member invitations, and inventory tracking.",
    tags: ["React", "PostgreSQL"],
  },
  {
    id: "dara",
    colSpan: 5,
    src: "",
    version: "06/2025 — PRESENT",
    title: "Dara",
    desc: "Backend for a platform bridging discerning customers with skilled service providers.",
    tags: ["Node.js", "REST APIs"],
  },
  {
    id: "boardseats",
    colSpan: 5,
    src: "https://res.cloudinary.com/gb6p9b7e/video/upload/v1790002509/boardseats.mp4",
    version: "06/2024 — PRESENT",
    title: "Boardseats",
    desc: "Platform connecting eligible candidates with organizations — MySQL access layer, stored procedures, optimized document retrieval.",
    tags: ["Liferay", "Spring Boot", "Vaadin", "MySQL"],
  },
  {
    id: "stanbic-grc",
    colSpan: 7,
    src: "https://res.cloudinary.com/gb6p9b7e/video/upload/v1790074163/grc.mp4",
    version: "09/2024 — PRESENT",
    title: "Governance, Risk & Compliance Portal",
    desc: "Incident entry module for Stanbic IBTC's enterprise governance, risk, and compliance portal.",
    tags: ["Java EE", "PostgreSQL"],
  },
  {
    id: "plant-entry",
    colSpan: 5,
    src: "https://res.cloudinary.com/gb6p9b7e/video/upload/v1790598650/plant.mp4",
    version: "06/2024 — 10/2024",
    title: "Plant Entry",
    desc: "Plant-performance monitoring and reporting system for Dangote Fertilizers, with JPA/Hibernate data access.",
    tags: ["Spring Boot", "Vaadin", "MySQL"],
  },
  {
    id: "choply",
    colSpan: 7,
    src: "",
    version: "05/2026 — PRESENT",
    title: "Choply",
    desc: "Choply is a food delivery app where you discover meals through short videos: restaurants post 8–15 second reels of their dishes, and you order straight from the feed. It gives strong up-and-coming restaurants a stage to be seen, and every order is delivered by Choplers. Customers earn Chop Rewards when friends they invite order, making Choply a Gen Z way to find and order food.",
    tags: ["Nest.js", "Supabase"],
  },
  {
    id: "business-expense",
    colSpan: 5,
    src: "",
    version: "",
    title: "Business Expense Management Dashboard",
    desc: "",
    tags: ["", ""],
  },
  {
    id: "scam-bustr",
    colSpan: 7,
    src: "",
    version: "",
    title: "Scam Bustr",
    desc: "",
    tags: ["", ""],
  },
  {
    id: "",
    colSpan: 5,
    src: "",
    version: "",
    title: "",
    desc: "",
    tags: ["", ""],
  },
  {
    id: "",
    colSpan: 7,
    src: "",
    version: "",
    title: "",
    desc: "",
    tags: ["", ""],
  },
];

/* ─── Projects ───────────────────────────────────────────────── */
const Projects = (): ReactElement => (
  <section id="projects" style={{ padding: sectionPad, borderTop: `1px solid ${token.outlineVariant}33` }}>
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-end",
        marginBottom: "clamp(32px, 6vw, 64px)",
        flexWrap: "wrap",
        gap: 16,
      }}
    >
      <div>
        <SectionLabel>// 03_RELEVANT_WORKS</SectionLabel>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: h2Size, fontWeight: 700, color: token.onSurface }}>
          Architectural Catalog
        </h2>
      </div>
      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: token.secondary }}>
        Total Projects Released: [{String(projectItems.length).padStart(2, "0")}]
      </span>
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "repeat(12,1fr)", gap: "clamp(32px, 5vw, 48px) 24px" }}>
      {projectItems.map((item, i) => (
        <ProjectCardVideo
          key={`${item.id}-${i}`}
          colSpan={item.colSpan}
          offsetTop={item.offsetTop}
          src={item.src}
          poster={item.poster}
          version={item.version}
          title={item.title}
          desc={item.desc}
          tags={item.tags}
        />
      ))}
    </div>
  </section>
);

/* ─── Experience ─────────────────────────────────────────────── */
interface ExperienceEntry {
  period: string;
  active: boolean;
  company: string;
  role: string;
  location: string;
  bullets?: string[];
  body?: string;
}

const experiences: ExperienceEntry[] = [
  {
    period: "10/2025 — PRESENT",
    active: true,
    company: "Purplegate Technologies",
    role: "Full-Stack Web Developer",
    location: "Remote",
    bullets: [
      "I collaborate with remote teams building scalable web apps with React, Next.js, Node.js, and NestJS.",
      "I build RESTful APIs, responsive UIs, and optimize application performance.",
    ],
  },
  {
    period: "04/2024 — PRESENT",
    active: true,
    company: "Integrated Software Services Limited",
    role: "Full-Stack Web Developer",
    location: "Surulere, Lagos State, Nigeria",
    bullets: [
      "I develop and maintain applications primarily with Spring Boot and Vaadin.",
      "I design and optimize MySQL schemas, configure JPA/Hibernate data access, and tune slow queries.",
    ],
  },
  {
    period: "05/2023 — 04/2024",
    active: false,
    company: "Mater Dei Polytechnic",
    role: "Lecturer (National Youth Service)",
    location: "Ugwuoba, Enugu State, Nigeria",
    body: "Taught ND1 and ND2 students System Analysis and Design, Introduction to Programming with C, and Data Analysis and Design amongst other courses. I also taught the students Java as an extra-curricular activity to help them master the language and programming in general.",
  },
  {
    period: "04/2021 — 10/2021",
    active: false,
    company: "Center for Information and Technical Support",
    role: "IT Support Intern",
    location: "Canaanland, Sango-Ota, Ogun State, Nigeria",
    body: "Gained hands-on experience across networking, technical support, and software development at Living Faith Church Headquarters, focusing on front-end skills with HTML, CSS, and JavaScript.",
  },
];

const Experience = (): ReactElement => (
  <section id="experience" style={{ padding: sectionPad, borderTop: `1px solid ${token.outlineVariant}33` }}>
    <div className="grid-12">
      <div className="span-label">
        <SectionLabel>// 04_CHRONOLOGY</SectionLabel>
      </div>
      <div className="span-body">
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: 1,
            background: `${token.outlineVariant}55`,
          }}
        />
        {experiences.map((e, i) => (
          <div
            key={i}
            className="exp-item"
            style={{ marginBottom: i < experiences.length - 1 ? "clamp(40px, 8vw, 64px)" : 0 }}
          >
            <div className={e.active ? "timeline-dot-active" : "timeline-dot"} />
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 13,
                color: e.active ? token.primaryContainer : token.secondary,
                marginBottom: 8,
              }}
            >
              {e.period}
            </div>
            <h3 className="exp-company">{e.company}</h3>
            <div
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: 16,
                color: token.outline,
                marginBottom: 4,
              }}
            >
              {e.role}
            </div>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 12,
                color: token.outline,
                opacity: 0.7,
                marginBottom: 16,
              }}
            >
              {e.location}
            </div>
            {e.bullets ? (
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
                {e.bullets.map((b, j) => (
                  <li
                    key={j}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 8,
                      fontFamily: "'Outfit', sans-serif",
                      fontSize: 16,
                      lineHeight: 1.6,
                      color: token.secondary,
                    }}
                  >
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", color: token.primaryContainer, flexShrink: 0 }}>
                      $
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 16, lineHeight: 1.6, color: token.secondary }}>
                {e.body}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ─── Contact ────────────────────────────────────────────────── */
const Contact = (): ReactElement => (
  <section
    id="contact"
    style={{
      padding: "clamp(64px, 12vw, 120px) 0 clamp(72px, 12vw, 128px)",
      borderTop: `1px solid ${token.outlineVariant}33`,
    }}
  >
    <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto" }}>
      <SectionLabel>// 05_ESTABLISH_CONNECTION</SectionLabel>
      <h2
        style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: h2Size,
          fontWeight: 700,
          color: token.onSurface,
          marginBottom: 32,
        }}
      >
        Ready for Production?
      </h2>
      <p
        style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: "clamp(16px, 2.4vw, 18px)",
          lineHeight: 1.6,
          color: token.secondary,
          marginBottom: 48,
        }}
      >
        Let's discuss how we can build your next enterprise ecosystem.
        I am currently open to new architectural challenges and strategic partnerships.
      </p>
      <div className="contact-actions">
        <a href="mailto:adeife.odude@stu.cu.edu.ng" className="btn-outline">
          <span className="material-symbols-outlined" style={{ fontSize: 20 }}>
            mail
          </span>
          EMAIL_ADEIFE
        </a>
        <a href="https://wa.me/2347010701231" target="_blank" rel="noopener noreferrer" className="btn-outline-dim">
          <span className="material-symbols-outlined" style={{ fontSize: 20 }}>
            chat
          </span>
          WHATSAPP_SECURE
        </a>
      </div>
    </div>
  </section>
);

/* ─── Footer ─────────────────────────────────────────────────── */
const Footer = (): ReactElement => (
  <footer
    style={{
      background: token.surface,
      borderTop: `1px solid ${token.outlineVariant}33`,
    }}
  >
    <div className="footer-inner">
      <span
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 12,
          letterSpacing: "0.1em",
          color: token.secondary,
        }}
      >
        ROOT / DEV / ARCHITECT
      </span>
      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: token.primaryContainer }}>
        © 2026 FULL_STACK_WEB_DEVELOPER // BUILT_FOR_PERFORMANCE
      </span>
      <div style={{ display: "flex", gap: 32 }}>
        {(["GitHub", "LinkedIn", "Source"] as const).map((l) => (
          <a
            key={l}
            href="#"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 13,
              color: "#849495",
              textDecoration: "none",
              transition: "color 0.3s",
              padding: "8px 0",
            }}
            onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) =>
              (e.currentTarget.style.color = token.primaryContainer)
            }
            onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = "#849495")}
          >
            {l}
          </a>
        ))}
      </div>
    </div>
  </footer>
);

/* ─── Cursor glow ────────────────────────────────────────────── */
const CursorGlow = (): ReactElement => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const move = (e: MouseEvent): void => {
      if (ref.current) {
        ref.current.style.left = e.clientX + "px";
        ref.current.style.top = e.clientY + "px";
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return (
    <div
      ref={ref}
      className="cursor-glow"
      style={{
        pointerEvents: "none",
        position: "fixed",
        zIndex: -1,
        width: 400,
        height: 400,
        background: "rgba(0,240,255,0.05)",
        borderRadius: "50%",
        filter: "blur(100px)",
        transform: "translate(-50%,-50%)",
      }}
    />
  );
};

/* ─── App ────────────────────────────────────────────────────── */
export default function App(): ReactElement {
  return (
    <>
      <GlobalStyles />
      <CursorGlow />
      <Nav />
      <main className="site-main">
        <Hero />
        <About />
        <Stack />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}