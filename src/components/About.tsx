import { site } from "@/content/site";

export default function About() {
  return (
    <section id="sobre" aria-label="Sobre" className="about">
      <p className="about__text" data-fill>
        {site.about.text.map((part, i) =>
          part.highlight ? (
            <span key={i} className="hl">
              {part.text}
            </span>
          ) : (
            <span key={i}>{part.text}</span>
          ),
        )}
      </p>
    </section>
  );
}
