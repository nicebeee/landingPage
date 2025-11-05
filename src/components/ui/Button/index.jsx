import React from "react";
import styles from "./index.module.scss";
import { ReactComponent as ArrowRight } from "./arrow-right.svg";

export default function Button({
  title,
  color = "primary",
  active = false,
  onClick,
  rightIcon = false,
}) {
  const btnClass = [
    styles.button,
    styles[color],
    active ? styles.active : "",
  ].join(" ");

  return (
    <div className={styles.wrapper}>
      <button className={btnClass} onClick={onClick}>
        <span className={styles.text}>{title}</span>

        {rightIcon && (
          <span className={styles.iconRight}>
            <ArrowRight />
          </span>
        )}
      </button>
    </div>
  );
}
