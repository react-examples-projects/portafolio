import { useTranslation } from "react-i18next";
import { ArrowUpRight } from "lucide-react";

export default function Project({
  _id,
  title,
  title_en,
  description,
  description_en,
  github,
  link,
  index = 0,
  ...props
}) {
  const { i18n } = useTranslation();
  const isEs = i18n.language === "es";
  const displayTitle = isEs ? title : title_en || title;
  const text = isEs ? description : description_en || description;

  const githubHref = github && github.trim() !== "" ? github : null;
  const linkHref = link && link.trim() !== "" ? link : null;
  const repoHref = githubHref || linkHref;

  return (
    <li className="project animate-in" style={{ "--index": 7 + index }} key={_id} {...props}>
      <div className="project__card">
        <div className="project__body">
          <div className="project__title-row">
            {repoHref ? (
              <a
                className="project__title-link"
                href={repoHref}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${displayTitle} — repositorio`}
                title="Repositorio"
              >
                <h3 className="project__title">{displayTitle}</h3>
              </a>
            ) : (
              <h3 className="project__title">{displayTitle}</h3>
            )}

            {linkHref && (
              <a
                className="project__icon-link"
                href={linkHref}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`Sitio web de ${displayTitle}`}
                title="Sitio web"
              >
                <ArrowUpRight size={16} aria-hidden />
              </a>
            )}
          </div>
          <p className="project__description">{text}</p>
        </div>
      </div>
    </li>
  );
}
