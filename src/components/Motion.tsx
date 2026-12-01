"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP, getEaseOut } from "@/lib/gsap";

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const smoothstep = (t: number) => t * t * (3 - 2 * t);
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * Todas as animações de scroll ficam aqui.
 * Sem JavaScript, ou com "reduzir movimento" ativado no sistema,
 * a página mostra tudo no estado final, sem animação.
 */
export default function Motion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = root.current;
        if (!el) return;
        const ease = getEaseOut();
        const q = <T extends HTMLElement = HTMLElement>(sel: string) => el.querySelector<T>(sel);
        const qa = <T extends HTMLElement = HTMLElement>(sel: string) => Array.from(el.querySelectorAll<T>(sel));
        const touched: HTMLElement[] = [];
        const keep = <T extends HTMLElement | null>(n: T) => {
          if (n) touched.push(n);
          return n;
        };

        // Liga o modo animado: trilhas altas + cenas fixas (ver globals.css → .is-live)
        el.classList.add("is-live");

        /* ---------------- Hero: entrada do título ---------------- */
        gsap.from(".rise > span", { yPercent: 105, duration: 0.9, ease, stagger: 0.09 });
        gsap.from("[data-hero-fade]", { autoAlpha: 0, duration: 0.7, ease, delay: 0.32 });

        /* ---------------- Hero: Sobre sobe por cima do vídeo ---------------- */
        gsap
          .timeline({ scrollTrigger: { trigger: "#sobre", start: "top bottom", end: "top top", scrub: true } })
          .to("[data-hero-media]", { scale: 1.08, ease: "none" }, 0)
          .to("[data-hero-shade]", { opacity: 0.7, ease: "none" }, 0);

        // Pausa o showreel quando o hero fica totalmente coberto
        const heroVideo = q<HTMLVideoElement>(".hero__video");
        if (heroVideo) {
          ScrollTrigger.create({
            trigger: "#sobre",
            start: "top top",
            onEnter: () => heroVideo.pause(),
            onLeaveBack: () => {
              heroVideo.play().catch(() => {});
            },
          });
        }

        /* ---------------- Sobre: palavras acendem em onda ---------------- */
        const fill = q("[data-fill]");
        if (fill) {
          const split = SplitText.create(fill, { type: "words", wordsClass: "w" });
          const words = split.words as HTMLElement[];
          const n = words.length;
          const W = 7; // quantas palavras acendem ao mesmo tempo
          const apply = (p: number) => {
            words.forEach((w, i) => {
              const t = smoothstep(clamp((p * (n + W) - i) / W));
              w.style.opacity = (0.16 + 0.84 * t).toFixed(3);
            });
          };
          apply(0);
          ScrollTrigger.create({
            trigger: fill,
            start: "top 85%",
            end: "bottom 50%",
            onUpdate: (self) => apply(self.progress),
            onRefresh: (self) => apply(self.progress),
          });
        }

        /* ---------------- Serviços: entrada do título, tela entra pela direita, carrossel ---------------- */
        const sTrack = q("[data-track='services']");
        if (sTrack) {
          const intro = keep(q("[data-svc-intro]"));
          const introParts = qa("[data-svc-intro] [data-in]");
          introParts.forEach(keep);
          const screen = keep(q("[data-screen]"));
          const reel = keep(q("[data-reel]"));
          const items = qa("[data-item]");
          const bgs = qa("[data-bg]");
          items.forEach(keep);
          bgs.forEach(keep);
          const videos = bgs.map((bg) => bg.querySelector<HTMLVideoElement>("[data-bg-video]"));
          const n = items.length;
          let active = -1;
          let pa = 0;

          // título "O que eu filmo." surge enquanto a seção entra na tela
          const applyIntro = (en: number) => {
            introParts.forEach((part, i) => {
              const e = easeOutCubic(clamp((en - i * 0.15) / 0.85));
              part.style.opacity = e.toFixed(3);
              part.style.transform = `translateY(${(32 * (1 - e)).toFixed(1)}px)`;
            });
          };
          // ...e vai para o fundo (diminui e desfoca) quando a tela dos serviços passa na frente
          const applyIntroOut = (out: number) => {
            if (!intro) return;
            intro.style.transform = `scale(${(1 - 0.06 * out).toFixed(4)})`;
            intro.style.filter = out > 0.001 ? `blur(${(8 * out).toFixed(2)}px)` : "none";
            intro.style.opacity = (1 - 0.55 * out).toFixed(3);
          };

          const apply = (p: number) => {
            pa = clamp(p / 0.14);
            applyIntroOut(pa);
            if (screen) {
              screen.style.transform = `translateX(${((1 - pa) * 100).toFixed(2)}%)`;
              screen.style.borderRadius = `${(16 * (1 - pa)).toFixed(1)}px`;
            }
            const itemH = items[0]?.offsetHeight || 200;
            const f = clamp((p - 0.16) / 0.78) * (n - 1);
            if (reel) reel.style.transform = `translateY(${(itemH * (1 - f)).toFixed(1)}px)`;
            items.forEach((it, i) => {
              const d = Math.min(Math.abs(i - f), 1);
              it.style.opacity = (1 - d * 0.68).toFixed(3);
              it.style.transform = `scale(${(1 - d * 0.08).toFixed(4)})`;
            });
            bgs.forEach((bg, i) => {
              bg.style.opacity = clamp(1 - Math.abs(i - f)).toFixed(3);
            });
            const now = Math.round(f);
            if (now !== active) {
              active = now;
              // Só o vídeo do item ativo toca (economiza bateria e dados)
              videos.forEach((v, i) => {
                if (!v) return;
                if (i === now && pa > 0) v.play().catch(() => {});
                else v.pause();
              });
            }
          };

          applyIntro(0);
          apply(0);
          ScrollTrigger.create({
            trigger: sTrack,
            start: "top bottom",
            end: "top 30%",
            onUpdate: (self) => applyIntro(self.progress),
            onRefresh: (self) => applyIntro(self.progress),
          });
          ScrollTrigger.create({
            trigger: sTrack,
            start: "top top",
            end: "bottom bottom",
            onUpdate: (self) => apply(self.progress),
            onRefresh: (self) => apply(self.progress),
            onLeave: () => videos.forEach((v) => v?.pause()),
            onLeaveBack: () => videos.forEach((v) => v?.pause()),
            onEnter: () => {
              active = -1;
            },
            onEnterBack: () => {
              active = -1;
            },
          });
        }

        /* ---------------- Processo → Contato ---------------- */
        const pTrack = q("[data-track='process']");
        if (pTrack) {
          const stage = q("[data-pc-stage]");
          const axis = q("[data-pc-axis]");
          const stepsBox = q("[data-steps]");
          const wipe = keep(q("[data-wipe]"));
          const steps = qa("[data-step]");
          const axisFill = keep(q("[data-axis-fill]"));
          const proc = keep(q("[data-layer='process']"));
          const con = keep(q("[data-layer='contact']"));
          const plate = keep(q("[data-plate]"));
          const plateContent = keep(q("[data-plate-content]"));
          const node = keep(q("[data-node]"));
          const n = steps.length;

          const apply = (p: number) => {
            // 1. painel colorido se abre de cima para baixo
            if (wipe) wipe.style.clipPath = `inset(${(clamp(p / 0.1) * 100).toFixed(2)}% 0 0 0)`;

            // 2. passos acendem um a um e o eixo vai sendo preenchido
            const pb = clamp((p - 0.12) / 0.4);
            const on = p < 0.11 ? 0 : Math.min(n, Math.floor(pb * n) + 1);
            steps.forEach((s, i) => s.setAttribute("data-on", i < on ? "1" : "0"));
            if (axisFill) axisFill.style.transform = `scaleY(${pb.toFixed(4)})`;

            // 3. processo sai
            const out = clamp((p - 0.58) / 0.1);
            if (proc) {
              proc.style.opacity = (1 - out).toFixed(3);
              proc.style.transform = `translateY(${(-24 * out).toFixed(1)}px)`;
              proc.style.visibility = out >= 1 ? "hidden" : "visible";
              proc.style.pointerEvents = out > 0.5 ? "none" : "auto";
            }

            // 4. contato entra
            const inn = clamp((p - 0.7) / 0.1);
            if (con) {
              con.style.opacity = inn.toFixed(3);
              con.style.visibility = inn <= 0 ? "hidden" : "visible";
              con.style.pointerEvents = inn > 0.5 ? "auto" : "none";
            }

            if (!plate || !stage) return;
            const st = stage.getBoundingClientRect();
            const pr = plate.getBoundingClientRect();
            // posição do eixo: centro no desktop, lateral esquerda no celular
            const ax = axis ? axis.getBoundingClientRect().left + 0.5 - st.left : pr.left + pr.width / 2 - st.left;
            const w = plate.offsetWidth;
            const h = plate.offsetHeight;
            const ox = Math.max(5, Math.min(w - 5, ax - (pr.left - st.left)));
            const oy = h / 2;

            // 5. o cartão cresce a partir do ponto onde o quadrado chega
            const qq = clamp((p - 0.8) / 0.1);
            const k = 1 - easeOutCubic(qq);
            plate.style.visibility = qq > 0 ? "visible" : "hidden";
            plate.style.clipPath =
              qq >= 1
                ? "none"
                : `inset(${(k * (oy - 5)).toFixed(1)}px ${(k * (w - ox - 5)).toFixed(1)}px ${(k * (h - oy - 5)).toFixed(1)}px ${(k * (ox - 5)).toFixed(1)}px)`;
            if (plateContent) plateContent.style.opacity = clamp((qq - 0.6) / 0.4).toFixed(3);

            // quadrado sai da ponta do eixo (abaixo do último passo) e desce até o cartão
            if (node) {
              const sb = stepsBox?.getBoundingClientRect();
              const y0 = sb ? sb.bottom - st.top : 0;
              const y1 = pr.top + oy - st.top;
              const m = easeInOutCubic(clamp((p - 0.6) / 0.18));
              node.style.left = `${ax.toFixed(1)}px`;
              node.style.transform = `translate(-50%, -50%) translateY(${(y0 + (y1 - y0) * m).toFixed(1)}px)`;
              node.style.opacity = p > 0.52 && qq <= 0 ? "1" : "0";
            }
          };

          apply(0);
          ScrollTrigger.create({
            trigger: pTrack,
            start: "top top",
            end: "bottom bottom",
            onUpdate: (self) => apply(self.progress),
            onRefresh: (self) => apply(self.progress),
          });
        }

        ScrollTrigger.refresh();

        return () => {
          el.classList.remove("is-live");
          qa("[data-step]").forEach((s) => s.setAttribute("data-on", "1"));
          // limpa os estilos inline aplicados nas cenas (volta ao estado final, sem animação)
          touched.forEach((n) => n.removeAttribute("style"));
        };
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="km">
      {children}
    </div>
  );
}
