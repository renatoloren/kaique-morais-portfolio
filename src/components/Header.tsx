import { site } from "@/content/site";

/**
 * O nome e os links invertem a cor conforme o fundo (mix-blend-mode).
 * O botão "Contato" fica numa camada separada, por cima, sem inverter.
 */
export default function Header() {
  return (
    <>
      <header className="header">
        <div className="header__row">
          <a href="#topo" className="header__brand lk">
            {site.name}
          </a>
          <nav aria-label="Seções" className="header__nav hide-sm">
            {site.nav.map((item) => (
              <a key={item.href} href={item.href} className="lk mono">
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <div className="header-cta">
        <a href={site.navCta.href} className="btn btn--light mono header-cta__btn hit">
          {site.navCta.label}
        </a>
      </div>
    </>
  );
}
