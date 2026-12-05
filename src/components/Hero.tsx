"use client";

import { useEffect, useState } from "react";
import { PROFILE, SOCIALS } from "@/lib/data";
import Icon from "./Icon";
import styles from "./Hero.module.css";

const ROLES = PROFILE.roles;

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = ROLES[roleIndex];
    const done = text === full;
    const empty = text === "";

    let delay = deleting ? 45 : 90;
    if (done && !deleting) delay = 1600;
    if (empty && deleting) delay = 350;

    const timer = setTimeout(() => {
      if (!deleting) {
        if (done) setDeleting(true);
        else setText(full.slice(0, text.length + 1));
      } else {
        if (empty) {
          setDeleting(false);
          setRoleIndex((i) => (i + 1) % ROLES.length);
        } else {
          setText(full.slice(0, text.length - 1));
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, roleIndex]);

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.grid} aria-hidden="true" />

      <div className="container">
        <div className={styles.inner}>
          <div className={styles.content}>
            <span className={styles.badge}>
              <span className={styles.pulse} />
              Available for opportunities
            </span>

            <h1 className={styles.title}>
              Hi, I&apos;m <span className="gradient-text">{PROFILE.firstName}</span>
              <span className={styles.role}>
                <span className={styles.cursor}>|</span>
                {text}
                <span className={styles.caret} />
              </span>
            </h1>

            <p className={styles.intro}>
              {PROFILE.title.split(" | ")[0]} based in {PROFILE.location},
              crafting clean web experiences and exploring the possibilities of
              artificial intelligence.
            </p>

            <div className={styles.cta}>
              <a href="#projects" className={styles.btnPrimary}>
                View Projects
                <Icon name="arrow-right" size={18} />
              </a>
              <a href="#contact" className={styles.btnGhost}>
                Get in Touch
              </a>
            </div>

            <ul className={styles.socials}>
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.social}
                    aria-label={s.label}
                    title={s.label}
                  >
                    <Icon name={s.icon} size={20} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.visual}>
            <div className={styles.card}>
              <div className={styles.cardGlow} aria-hidden="true" />
              <span className={styles.cardLabel}>// about</span>
              <pre className={styles.code}>
                <code>
                  <span className={styles.cKey}>const</span>{" "}
                  <span className={styles.cVar}>rahman</span> = {"{\n"}
                  {"  "}name: <span className={styles.cStr}>&apos;Rahman Leon&apos;</span>,
                  {"\n  "}role: <span className={styles.cStr}>&apos;Developer&apos;</span>,
                  {"\n  "}location: <span className={styles.cStr}>&apos;Rajshahi&apos;</span>,
                  {"\n  "}passion: [<span className={styles.cStr}>&apos;Code&apos;</span>,{" "}
                  <span className={styles.cStr}>&apos;AI&apos;</span>],
                  {"\n  "}available: <span className={styles.cBool}>true</span>,
                  {"\n}"};
                </code>
              </pre>
              <div className={styles.cardFooter}>
                <span className={styles.stackPill}>React</span>
                <span className={styles.stackPill}>Node.js</span>
                <span className={styles.stackPill}>AI</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className={styles.scroll} aria-label="Scroll to about">
        <span className={styles.scrollDot} />
      </a>
    </section>
  );
}