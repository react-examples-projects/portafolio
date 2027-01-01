import { FiMoon, FiSun } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import useThemeContext from "../hooks/useThemeContext";

export default function Navbar() {
  const { currentTheme, toggle } = useThemeContext();
  const { t, i18n } = useTranslation(["navbar"]);
  const isDark = currentTheme === "dark";
  const lang = i18n.language === "es" ? "english" : "spanish";
  const themeLang = isDark
    ? i18n.language === "es"
      ? "claro"
      : "light"
    : i18n.language === "es"
      ? "oscuro"
      : "dark";

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === "es" ? "en" : "es");
  };

  return (
    <header className="header">
      <div className="header__blur" aria-hidden />
      <nav className="header__nav">
        <button
          className="header__action"
          type="button"
          onClick={toggle}
          title={t("btnThemeTitle", { theme: themeLang })}
          aria-label={t("btnThemeTitle", { theme: themeLang })}
        >
          {isDark ? <FiSun /> : <FiMoon />}
        </button>
        <button
          className="header__action"
          type="button"
          onClick={toggleLanguage}
          title={t("btnLanguageTitle", { lang })}
          aria-label={t("btnLanguageTitle", { lang })}
        >
          {i18n.language === "en" ? "ES" : "EN"}
        </button>
      </nav>
    </header>
  );
}
