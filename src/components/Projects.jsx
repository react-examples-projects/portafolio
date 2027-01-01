import { useTranslation } from "react-i18next";
import Project from "./Project";
import projects from "../resources/projects.json";

export default function Projects() {
  const { t } = useTranslation(["projects"]);

  return (
    <section className="projects">
      <h2 className="section-heading animate-in" style={{ "--index": 6 }}>
        {t("title")}
      </h2>
      <ul className="projects__list">
        {projects.map((project, index) => (
          <Project key={project._id} {...project} index={index} />
        ))}
      </ul>
    </section>
  );
}
