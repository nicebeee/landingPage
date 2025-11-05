import styles from "./index.module.scss";
import Button from "../../ui/Button/index.jsx";
import heroImage from "./main-image.png";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.hero__content}>
          <h1 className={styles.hero__title}>Get More Done with whitepace</h1>
          <p className={styles.hero__description}>
            Project management software that enables your teams to collaborate,
            plan, analyze and manage everyday tasks
          </p>
          <Button
            title="Try Whitepace free"
            color="primaryLight"
            rightIcon="true"
          />
        </div>
        <div className={styles.hero__image}>
          <img src={heroImage} alt="Hero Images"></img>
        </div>
      </div>
    </section>
  );
}
