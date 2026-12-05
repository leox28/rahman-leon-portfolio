import { PROFILE, SOCIALS } from "@/lib/data";
import Icon from "./Icon";
import Reveal from "./Reveal";
import Section from "./Section";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={
        <>
          Let&apos;s build something <span className="gradient-text">together</span>
        </>
      }
      description="Have a project in mind, a question, or just want to say hi? My inbox is always open."
    >
      <Reveal>
        <div className={styles.panel}>
          <div className={styles.glow} aria-hidden="true" />

          <div className={styles.info}>
            <h3 className={styles.heading}>Get in touch</h3>
            <a href={`mailto:${PROFILE.email}`} className={styles.email}>
              <span className={styles.emailIcon}>
                <Icon name="mail" size={20} />
              </span>
              {PROFILE.email}
            </a>

            <ul className={styles.socials}>
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.social}
                  >
                    <Icon name={s.icon} size={20} />
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <a
            href={`mailto:${PROFILE.email}`}
            className={styles.cta}
          >
            Say Hello
            <Icon name="arrow-right" size={18} />
          </a>
        </div>
      </Reveal>
    </Section>
  );
}