import { site } from "@/content/site";
import CopyEmailButton from "./CopyEmailButton";
import { ArrowUp, ArrowUpRight } from "./Icons";

/**
 * Processo + Contato dividem a mesma "cena" fixa na tela:
 * painel colorido se abre → passos acendem no eixo → o processo some →
 * um quadrado sai da ponta do eixo, desce e cresce até virar o cartão de contato.
 */
export default function ProcessContact() {
  const { process, contact, footer, name } = site;
  const year = new Date().getFullYear();

  return (
    <section id="processo" aria-label="Processo e contato" className="pc">
      <div className="pc__track" data-track="process">
        <div id="contato" className="pc__anchor" aria-hidden="true" />
        <div className="pc__stage" data-pc-stage>
          <div className="pc__axis" data-pc-axis aria-hidden="true" />

          {/* ---------- Processo ---------- */}
          <div className="pc__layer pc__layer--process" data-layer="process">
            <div className="pc__head pc-indent">
              <h2 className="pc__title">
                {process.title}
                <br />
                <span className="hl">{process.titleHighlight}</span>
              </h2>
            </div>
            <div className="steps" data-steps>
              <div className="steps__line" aria-hidden="true">
                <div className="steps__fill" data-axis-fill />
              </div>
              <ol className="steps__list">
                {process.steps.map((step, i) => (
                  <li key={step.title} className="step" data-step data-on="1">
                    <h3 className="step__title">{step.title}</h3>
                    <span className="step__num mono">{String(i + 1).padStart(2, "0")}</span>
                    <p className="step__desc">{step.description}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* ---------- Contato ---------- */}
          <div className="pc__layer pc__layer--contact" data-layer="contact">
            <div className="pc__head pc__head--contact cols pc-indent">
              <h2 className="contact__title">
                {contact.title}
                <br />
                <span className="hl">{contact.titleHighlight}</span>
              </h2>
              <p className="contact__desc">{contact.description}</p>
            </div>

            <div className="plate" data-plate>
              <div className="plate__content" data-plate-content>
                <CopyEmailButton
                  email={contact.email}
                  label={contact.copyLabel}
                  copiedLabel={contact.copiedLabel}
                  copiedStatus={contact.copiedStatus}
                />
                <div className="plate__links">
                  {contact.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mono u plate__link"
                    >
                      {link.label} <ArrowUpRight />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <footer className="footer cols mono pc-indent">
              <span>
                {name} · © {year}
              </span>
              <span className="hide-sm">{footer.note}</span>
              <a href="#topo" className="lk-d footer__top">
                {footer.backToTop} <ArrowUp />
              </a>
            </footer>
          </div>

          <div className="pc__node" data-node aria-hidden="true" />
          <div className="pc__wipe" data-wipe aria-hidden="true">
            <p className="pc__wipe-text">
              {process.wipeLine1}
              <br />
              <span className="hl">{process.wipeLine2}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
