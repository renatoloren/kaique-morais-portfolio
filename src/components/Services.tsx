import { site } from "@/content/site";

export default function Services() {
  const { services } = site;

  return (
    <section id="servicos" aria-label="Serviços" className="services">
      <div className="services__track" data-track="services">
        <div className="stage">
          <div className="services__intro" data-svc-intro>
            <h2 className="services__title" data-in>
              {services.title} <span className="hl">{services.titleHighlight}</span>
            </h2>
            <p className="services__desc" data-in>
              {services.description}
            </p>
          </div>

          <div className="services__screen" data-screen>
            {services.items.map((item) => (
              <div key={item.name} className="services__bg" data-bg>
                <div
                  className="services__tint"
                  style={{ background: `radial-gradient(80% 90% at 50% 40%, ${item.tint}, #141412)` }}
                />
                {item.video ? (
                  <video
                    className="services__video"
                    src={item.video}
                    poster={item.poster || undefined}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-hidden="true"
                    data-bg-video
                  />
                ) : null}
              </div>
            ))}
            <div className="services__overlay" aria-hidden="true" />

            <div className="services__reel-window">
              <ul className="services__reel" data-reel>
                {services.items.map((item) => (
                  <li key={item.name} className="services__item" data-item>
                    <h3 className="services__name">{item.name}</h3>
                    <p className="services__item-desc">{item.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
