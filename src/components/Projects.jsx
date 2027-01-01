import { useState } from "react";
import { useTranslation } from "react-i18next";
import Project from "./Project";
import projects from "../resources/projects.json";

const CATEGORIES = [
  { value: "importants", rank: 2, translation: "importants" },
  { value: "casuals", rank: 1, translation: "casuals" },
  { value: "practice", rank: 0, translation: "practices" },
];

export default function Projects() {
  const { t } = useTranslation(["projects"]);
  const [category, setCategory] = useState("importants");

  const active = CATEGORIES.find((cat) => cat.value === category);
  const filtered = projects.filter((project) => project.rank === active.rank);

  return (
    <section className="projects">
      <div className="projects__head animate-in" style={{ "--index": 6 }}>
        <h2 className="section-heading">{t("title")}</h2>
        <select
          className="projects__select"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          aria-label={t("filter")}
        >
          {CATEGORIES.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {t(cat.translation)}
            </option>
          ))}
        </select>
      </div>

      <ul className="projects__list">
        {filtered.map((project, index) => (
          <Project key={project._id} {...project} index={index} />
        ))}
      </ul>
    </section>
  );
}
