import styles from "./index.module.scss";
import Cards from "../../common/Cards";
import iconPng from "./Icon.png";

export default function ChooseYourPlan() {
  return (
    <section className={styles.main}>
      <div className={styles.container}>
        <div className={styles.main__content}>
          <h2 className={styles.main__title}>Choose Your Plan</h2>
          <img
            src={iconPng}
            alt="Choose Your Plan Icon"
            className={styles.main__icon}
          />
          <p className={styles.main__description}>
            Whether you want to get organized, keep your personal life on track,
            or boost workplace productivity, Whitepace has the right plan for
            you.
          </p>
        </div>

        {/* Блок с карточками */}
        <div className={styles.main__cards}>
          <Cards />
        </div>
      </div>
    </section>
  );
}
