import styles from "./index.module.scss";
import { Link } from "react-router-dom";
import { ReactComponent as LogoIcon } from "../../../assets/icons/logo.svg";
import { NavMenu } from "../../../data/NavMenu.js";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footer__top}>
          <Link to="/" className={styles.footer__logo}>
            <LogoIcon width={37} height={29} />
            <p>whitepace</p>
          </Link>

          <div className={styles.footer__nav}>
            <ul className={styles.footer__navList}>
              {NavMenu.map((item, index) => (
                <li key={index} className={styles.footer__navItem}>
                  <a href={item.link} className={styles.footer__navLink}>
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.footer__socials}>
            <a href="#" aria-label="Instagram">
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="currentColor"
              >
                <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.9.2 2.4.5.6.3 1 .6 1.5 1.1.5.5.8.9 1.1 1.5.3.5.4 1.2.5 2.4.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 1.9-.5 2.4-.3.6-.6 1-1.1 1.5-.5.5-.9.8-1.5 1.1-.5.3-1.2.4-2.4.5-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.9-.2-2.4-.5-.6-.3-1-.6-1.5-1.1-.5-.5-.8-.9-1.1-1.5-.3-.5-.4-1.2-.5-2.4-.1-1.3-.1-1.7-.1-4.9s0-3.6.1-4.9c.1-1.2.2-1.9.5-2.4.3-.6.6-1 1.1-1.5.5-.5.9-.8 1.5-1.1.5-.3 1.2-.4 2.4-.5C8.4 2.3 8.8 2.2 12 2.2M12 0C8.7 0 8.3 0 7 .1 5.7.1 4.7.3 3.9.7c-.8.3-1.5.8-2.2 1.5C.9 3 0.4 3.7.1 4.5.1 5.3 0 6.3 0 7.6v8.8c0 1.3.1 2.3.1 3.1.3.8.8 1.5 1.5 2.2.7.7 1.4 1.2 2.2 1.5.8.3 1.8.5 3.1.5h8.8c1.3 0 2.3-.1 3.1-.5.8-.3 1.5-.8 2.2-1.5.7-.7 1.2-1.4 1.5-2.2.3-.8.5-1.8.5-3.1V7.6c0-1.3-.1-2.3-.5-3.1-.3-.8-.8-1.5-1.5-2.2-.7-.7-1.4-1.2-2.2-1.5C16.3.1 15.3 0 14 0H12z" />
                <path d="M12 5.8A6.2 6.2 0 1 0 18.2 12 6.2 6.2 0 0 0 12 5.8Zm0 10.3A4.1 4.1 0 1 1 16.1 12 4.1 4.1 0 0 1 12 16.1Z" />
                <circle cx="18.4" cy="5.6" r="1.4" />
              </svg>
            </a>
            <a href="#" aria-label="Facebook">
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="currentColor"
              >
                <path d="M13 3h4V0h-4c-3.3 0-6 2.7-6 6v3H4v4h3v11h4V13h3l1-4h-4V6c0-1.1.9-2 2-2z" />
              </svg>
            </a>
          </div>
        </div>

        <div className={styles.footer__bottom}>
          <p>© 2025 by Nicebee. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
