import type { ReactNode } from "react";
import Reveal from "./Reveal";
import styles from "./Section.module.css";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  children: ReactNode;
  className?: string;
};

/**
 * Consistent section shell: anchored <section>, centered/left heading block
 * with an eyebrow label, gradient title accent, and optional description.
 */
export default function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className = "",
}: SectionProps) {
  return (
    <section id={id} className={`${styles.section} ${className}`}>
      <div className="container">
        <Reveal className={styles.header}>
          <span className={styles.eyebrow}>
            <span className={styles.dot} />
            {eyebrow}
          </span>
          <h2 className={styles.title}>{title}</h2>
          {description && <p className={styles.description}>{description}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}