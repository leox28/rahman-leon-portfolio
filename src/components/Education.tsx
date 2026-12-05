import { EDUCATION } from "@/lib/data";
import Icon from "./Icon";
import Reveal from "./Reveal";
import Section from "./Section";
import styles from "./Education.module.css";

export default function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education"
      title={
        <>
          My <span className="gradient-text">learning journey</span>
        </>
      }
    >
      <div className={styles.timeline}>
        {EDUCATION.map((item, i) => (
          <Reveal key={item.school} delay={i * 100}>
            <div className={styles.item}>
              <div className={styles.marker}>
                <Icon name="graduation" size={22} />
              </div>
              <div className={styles.card}>
                <div className={styles.head}>
                  <h3 className={styles.school}>{item.school}</h3>
                  <span className={styles.period}>{item.period}</span>
                </div>
                <p className={styles.program}>{item.program}</p>
                <span className={styles.location}>
                  <Icon name="location" size={15} />
                  {item.location}
                </span>
                <p className={styles.note}>{item.note}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}