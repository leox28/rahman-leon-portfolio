"use client";

import { useEffect, useState } from "react";
import { NAV_ITEMS, PROFILE, SOCIALS } from "@/lib/data";
import Icon from "./Icon";
import Logo from "./Logo";
import styles from "./Footer.module.css";

export default function Footer() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <a href="#home" className={styles.brand} aria-label="Rahman Leon — home">
            <Logo size={36} />
            <span className={styles.brandName}>{PROFILE.name}</span>
          </a>

          <nav aria-label="Footer">
            <ul className={styles.nav}>
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className={styles.navLink}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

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
                  <Icon name={s.icon} size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.bottom}>
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. Crafted with care.
          </p>
          <p className={styles.made}>
            Built with <span className="gradient-text">React</span> &amp; a lot of
            curiosity.
          </p>
        </div>
      </div>

      <a
        href="#home"
        className={`${styles.toTop} ${show ? styles.toTopShow : ""}`}
        aria-label="Back to top"
      >
        <Icon name="arrow-up" size={20} />
      </a>
    </footer>
  );
}