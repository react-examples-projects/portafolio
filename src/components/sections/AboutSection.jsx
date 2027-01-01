import { useTranslation } from "react-i18next";
import { RiFileList2Line } from "react-icons/ri";
import CV_ES from "../../resources/cv_es.pdf";
import CV_EN from "../../resources/cv_en.pdf";
import BlurFade from "../BlurFade";

export default function AboutSection() {
  const { t, i18n } = useTranslation(["aboutme"]);
  const cv = i18n.language === "es" ? CV_ES : CV_EN;

  return (
    <section id="about" className="about">
      <BlurFade>
        <h2 className="section-title">{t("aboutTitle")}</h2>
      </BlurFade>
      <BlurFade delay={0.05}>
        <p className="about__text">{t("summary")}</p>
      </BlurFade>
      <BlurFade delay={0.1}>
        <div className="about__actions">
          <a
            className="btn btn--primary"
            href={cv}
            target="_blank"
            rel="noreferrer noopener"
          >
            {t("cv")}
            <RiFileList2Line aria-hidden />
          </a>
        </div>
      </BlurFade>
    </section>
  );
}
