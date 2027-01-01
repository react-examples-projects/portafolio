import { useTranslation } from "react-i18next";
import Atropos from "./Atropos";
import Profile from "../resources/profile.jpg";
import CV_ES from "../resources/libardo-rengifo-cv-es.pdf";
import CV_EN from "../resources/libardo-rengifo-cv-en.pdf";
import { PROFILE, SOCIAL } from "../resources/resume";

export default function AboutMe() {
  const { t, i18n } = useTranslation(["aboutme"]);
  const cv = i18n.language === "es" ? CV_ES : CV_EN;

  return (
    <section className="hero">
      <div className="hero__avatar-wrap animate-in" style={{ "--index": 0 }}>
        <Atropos className="hero__avatar">
          <img className="hero__avatar-img" src={Profile} alt={t("profile")} title={t("profile")} />
        </Atropos>
      </div>

      <h1 className="hero__name animate-in" style={{ "--index": 1 }}>
        {PROFILE.name}
      </h1>
      <p className="hero__text animate-in" style={{ "--index": 2 }}>
        {t("role")}
      </p>
      <p className="hero__text animate-in" style={{ "--index": 3 }}>
        {t("bio")}
      </p>
      <p className="hero__text animate-in" style={{ "--index": 4 }}>
        {t("location")}
      </p>

      <ul className="hero__links animate-in" style={{ "--index": 5 }}>
        {SOCIAL.map((social) => (
          <li key={social.label}>
            <a className="text-link" href={social.href} target="_blank" rel="noreferrer noopener">
              {social.label}
            </a>
          </li>
        ))}
        <li>
          <a className="text-link" href={cv} target="_blank" rel="noreferrer noopener">
            {t("cv")}
          </a>
        </li>
      </ul>
    </section>
  );
}
