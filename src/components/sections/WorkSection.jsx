import { useTranslation } from "react-i18next";
import BlurFade from "../BlurFade";

export default function WorkSection() {
  const { t } = useTranslation(["work"]);
  const items = t("items", { returnObjects: true });

  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <section id="work" className="work">
      <BlurFade>
        <h2 className="section-title">{t("title")}</h2>
      </BlurFade>
      <div className="work__list">
        {items.map((work, index) => (
          <BlurFade key={`${work.company}-${index}`} delay={0.05 + index * 0.05}>
            <a
              className="work-row"
              href={work.href || "#"}
              target="_blank"
              rel="noreferrer noopener"
            >
              <span className="work-row__logo" aria-hidden>
                {(work.company || "?").charAt(0)}
              </span>
              <span className="work-row__info">
                <span className="work-row__company">{work.company}</span>
                <span className="work-row__title">{work.title}</span>
              </span>
              <span className="work-row__dates">
                {work.start} – {work.end}
              </span>
            </a>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}
