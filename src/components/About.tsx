import { PROFILE } from "@/lib/data";
import Icon from "./Icon";
import Reveal from "./Reveal";
import Section from "./Section";
import styles from "./About.module.css";

const FACTS = [
  { icon: "location" as const, label: "Based in", value: PROFILE.location },
  { icon: "graduation" as const, label: "Studying", value: "HSC" },
  { icon: "code" as const, label: "Focus", value: "Web & AI" },
];

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About Me"
      title={
        <>
          A little about <span className="gradient-text">who I am</span>
        </>
      }
    >
      <div className={styles.grid}>
        <div className={styles.text}>
          {PROFILE.about.map((paragraph, i) => (
            <Reveal key={i} delay={i * 100}>
              <p className={styles.paragraph}>{paragraph}</p>
            </Reveal>
          ))}
        </div>

        <div className={styles.cards}>
          {FACTS.map((fact, i) => (
            <Reveal key={fact.label} delay={i * 100} from="right">
              <div className={styles.card}>
                <span className={styles.icon}>
                  <Icon name={fact.icon} size={22} />
                </span>
                <div>
                  <span className={styles.label}>{fact.label}</span>
                  <span className={styles.value}>{fact.value}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}