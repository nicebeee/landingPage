import React, { useState } from "react";
import styles from "./index.module.scss";
import { NavMenu } from "../../../data/NavMenu.js";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className={styles.nav}>
      {/* Бургер-кнопка */}
      <button
        className={`${styles.burger} ${open ? styles.active : ""}`}
        onClick={() => setOpen(!open)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Список меню */}
      <ul className={`${styles.nav__list} ${open ? styles.open : ""}`}>
        {NavMenu.map((item, index) => (
          <li key={index} className={styles.nav__item}>
            <a
              href={item.link}
              className={styles.nav__link}
              onClick={() => setOpen(false)} // закрывает меню при клике
            >
              {item.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
