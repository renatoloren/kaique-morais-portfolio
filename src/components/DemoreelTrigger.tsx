"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Close, Play } from "./Icons";

type Props = {
  youtube: string;
  cursorLabel: string;
  ariaLabel: string;
  closeLabel: string;
  modalTitle: string;
};

/** Extrai o ID de links do YouTube (watch?v=, youtu.be/, /shorts/, /embed/) */
function getYouTubeId(url: string): string | null {
  if (!url || url.includes("[")) return null; // ainda é o placeholder
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) {
      const id = u.pathname.slice(1).split("/")[0];
      return /^[\w-]{6,}$/.test(id) ? id : null;
    }
    const v = u.searchParams.get("v");
    const m = u.pathname.match(/\/(shorts|embed|live)\/([^/?#]+)/);
    const id = v || (m ? m[2] : null);
    return id && /^[\w-]{6,}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

const EXIT_MS = 200;

export default function DemoreelTrigger({ youtube, cursorLabel, ariaLabel, closeLabel, modalTitle }: Props) {
  const hitRef = useRef<HTMLButtonElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const cur = useRef({ x: -400, y: -400, tx: -400, ty: -400, s: 0, ts: 0, raf: 0 });
  const reduce = useRef(false);

  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);
  const [liquid, setLiquid] = useState(false);
  const [mounted, setMounted] = useState(false);

  const videoId = getYouTubeId(youtube);

  useEffect(() => {
    setMounted(true);
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // A refração (liquid glass) só funciona em navegadores Chromium. Nos outros fica o vidro fosco.
    setLiquid(typeof (window as unknown as { chrome?: unknown }).chrome !== "undefined");
    const c = cur.current;
    return () => cancelAnimationFrame(c.raf);
  }, []);

  /* ---------------- Cursor circular que segue o mouse ---------------- */
  const tick = useCallback(() => {
    const c = cur.current;
    if (c.raf) return;
    const step = () => {
      const k = reduce.current ? 1 : 0.22;
      c.x += (c.tx - c.x) * k;
      c.y += (c.ty - c.y) * k;
      c.s += (c.ts - c.s) * (reduce.current ? 1 : 0.25);
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px) scale(${c.s.toFixed(3)})`;
      }
      const done = Math.abs(c.tx - c.x) < 0.3 && Math.abs(c.ty - c.y) < 0.3 && Math.abs(c.ts - c.s) < 0.003;
      c.raf = done ? 0 : requestAnimationFrame(step);
    };
    c.raf = requestAnimationFrame(step);
  }, []);

  const track = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const parent = hitRef.current?.parentElement;
    if (!parent) return;
    const b = parent.getBoundingClientRect();
    const c = cur.current;
    c.tx = e.clientX - b.left;
    c.ty = e.clientY - b.top;
    if (c.s < 0.01) {
      c.x = c.tx;
      c.y = c.ty;
    }
    tick();
  };

  const setScale = (s: number) => {
    cur.current.ts = s;
    tick();
  };

  /* ---------------- Modal ---------------- */
  const openModal = () => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    setOpen(true);
    requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
  };

  const closeModal = useCallback(() => {
    setShown(false);
    window.setTimeout(() => {
      setOpen(false);
      lastFocus.current?.focus?.();
    }, EXIT_MS);
  }, []);

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      html.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, closeModal]);

  const src = videoId
    ? `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`
    : null;

  return (
    <>
      <button
        ref={hitRef}
        type="button"
        className="reel-hit"
        aria-label={ariaLabel}
        aria-haspopup="dialog"
        onClick={openModal}
        onPointerEnter={(e) => {
          track(e);
          setScale(1);
        }}
        onPointerMove={track}
        onPointerLeave={() => setScale(0)}
        onPointerDown={() => setScale(0.88)}
        onPointerUp={() => setScale(1)}
      />

      <div ref={cursorRef} className={`reel-cur${liquid ? " reel-cur--liquid" : ""}`} aria-hidden="true">
        <Play size={16} />
        <span className="mono reel-cur__label">{cursorLabel}</span>
      </div>

      {/* Filtro de refração usado pelo cursor "liquid glass" */}
      <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <filter id="km-liquid" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.011 0.011" numOctaves={2} seed={7} result="noise" />
          <feGaussianBlur in="noise" stdDeviation="2" result="soft" />
          <feDisplacementMap in="SourceGraphic" in2="soft" scale={42} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      {mounted && open
        ? createPortal(
            <div className={`reel-dlg${shown ? " is-on" : ""}`} role="dialog" aria-modal="true" aria-label={modalTitle}>
              <div className="reel-dlg__bd" onClick={closeModal} aria-hidden="true" />
              <div className="reel-dlg__box">
                <div className="reel-dlg__bar">
                  <p className="mono reel-dlg__title">{modalTitle}</p>
                  <button ref={closeRef} type="button" className="btn mono reel-dlg__close" onClick={closeModal}>
                    {closeLabel} <Close />
                  </button>
                </div>
                <div className="reel-dlg__frame">
                  {src ? (
                    <iframe
                      src={src}
                      title={modalTitle}
                      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                      allowFullScreen
                    />
                  ) : (
                    <p className="mono reel-dlg__missing">
                      Adicione o link do YouTube em src/content/site.ts → demoreel.youtube
                    </p>
                  )}
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
