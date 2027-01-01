import { useTranslation } from "react-i18next";
import { SKILLS } from "../../resources/resume";
import BlurFade from "../BlurFade";

export default function SkillsSection() {
  const { t } = useTranslation(["skills"]);

  return (
    <section id="skills" className="skills">
      <BlurFade>
        <h2 className="section-title">{t("title")}</h2>
      </BlurFade>
      <div className="skills__grid">
        {SKILLS.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <BlurFade key={skill.name} delay={0.05 + index * 0.04}>
              <div className="skill-badge">
                <Icon className="skill-badge__icon" aria-hidden />
                <span>{skill.name}</span>
              </div>
            </BlurFade>
          );
        })}
      </div>
    </section>
  );
}
