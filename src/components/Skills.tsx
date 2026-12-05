import { SKILL_GROUPS } from "@/lib/data";
import Reveal from "./Reveal";
import Section from "./Section";
import styles from "./Skills.module.css";

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title={
        <>
          My <span className="gradient-text">technical toolkit</span>
        </>
      }
      description="The languages, frameworks, and technologies I use to bring ideas to life."
    >
      <div className={styles.grid}>
        {SKILL_GROUPS.map((group, gi) => (
          <Reveal key={group.category} delay={gi * 90}>
            <div className={styles.group}>
              <h3 className={styles.groupTitle}>{group.category}</h3>
              <ul className={styles.list}>
                {group.skills.map((skill, si) => (
                  <li
                    key={skill}
                    className={styles.skill}
                    style={{ transitionDelay: `${si * 30}ms` }}
                  >
                    <span className={styles.dot} />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}