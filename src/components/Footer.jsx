import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation(["footer"]);

  return (
    <footer className="footer">
      <p className="footer__credit">
        {t("made")}
        <span className="footer__heart">♥</span>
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
    </footer>
  );
}
