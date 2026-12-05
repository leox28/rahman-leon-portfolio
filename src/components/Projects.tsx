import { PROJECTS, type Project } from "@/lib/data";
import Icon from "./Icon";
import Reveal from "./Reveal";
import Section from "./Section";
import styles from "./Projects.module.css";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal delay={index * 100}>
      <article className={styles.card}>
        <div
          className={styles.accent}
          style={{ background: project.gradient }}
          aria-hidden="true"
        />
        <div className={styles.body}>
          <div className={styles.top}>
            <span className={styles.index}>
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className={styles.featured}>
              <Icon name="sparkles" size={14} />
              Featured
            </span>
          </div>

          <h3 className={styles.title}>{project.title}</h3>
          <p className={styles.description}>{project.description}</p>

          <ul className={styles.tags}>
            {project.tags.map((tag) => (
              <li key={tag} className={styles.tag}>
                {tag}
              </li>
            ))}
          </ul>

          <div className={styles.links}>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              <Icon name="github" size={18} />
              Code
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                <Icon name="external" size={18} />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title={
        <>
          Things I&apos;ve <span className="gradient-text">built</span>
        </>
      }
      description="A selection of projects that reflect my curiosity and growth as a developer."
    >
      <div className={styles.grid}>
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </Section>
  );
}