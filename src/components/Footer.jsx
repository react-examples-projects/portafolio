import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation(["footer"]);

  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__credit">
          {t("made")}
          <span className="footer__heart" aria-hidden="true">
            ♥
          </span>
          {t("by")}
          <a
            className="text-link"
            href="https://github.com/znareak"
            target="_blank"
            rel="noreferrer noopener"
          >
            @Libardo
          </a>
        </p>
      </div>
    </footer>
  );
}
