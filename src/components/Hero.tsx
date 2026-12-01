import { site } from "@/content/site";
import DemoreelTrigger from "./DemoreelTrigger";
import { Play } from "./Icons";

export default function Hero() {
  const { hero, demoreel } = site;
  return (
    <section id="topo" aria-label="Abertura" className="hero">
      <div className="hero__wrap">
        <div className="hero__media" data-hero-media>
          {/* Fundo animado: aparece enquanto o vídeo não carrega (ou se não houver vídeo) */}
          <div className="blob blob--1" aria-hidden="true" />
          <div className="blob blob--2" aria-hidden="true" />
          <div className="blob blob--3" aria-hidden="true" />
          {hero.video ? (
            <video
              className="hero__video"
              src={hero.video}
              poster={hero.poster || undefined}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
            />
          ) : null}
          <div className="hero__gradient" aria-hidden="true" />
        </div>
        <div className="hero__shade" data-hero-shade aria-hidden="true" />

        {/* O vídeo inteiro é clicável e abre o demoreel */}
        <DemoreelTrigger
          youtube={demoreel.youtube}
          cursorLabel={demoreel.cursorLabel}
          ariaLabel={demoreel.ariaLabel}
          closeLabel={demoreel.closeLabel}
          modalTitle={demoreel.modalTitle}
        />

        <div className="hero__content cols">
          <h1 className="hero__title">
            <span className="rise">
              <span>{hero.titleLine1}</span>
            </span>
            <span className="rise">
              <span className="hl">{hero.titleLine2}</span>
            </span>
          </h1>
          <div className="hero__side" data-hero-fade>
            <p className="hero__desc">{hero.description}</p>
            <span className="reel-pill mono" aria-hidden="true">
              <span className="reel-pill__icon">
                <Play size={12} />
              </span>
              {demoreel.mobileLabel}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
