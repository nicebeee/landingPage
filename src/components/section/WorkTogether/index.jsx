import styles from "./index.module.scss";
import Button from "../../ui/Button/index.jsx";
import mainImage from "./main-image.png";

export default function WorkToget() {
  return (
    <section className={styles.wt}>
      <div className={styles.container}>
        <div className={styles.wt__image}>
          <img src={mainImage} alt="Hero Images"></img>
        </div>
        <div className={styles.wt__content}>
          <h1 className={styles.wt__title}>Work together</h1>
          <p className={styles.wt__description}>
            With whitepace, share your notes with your colleagues and
            collaborate on them. You can also publish a note to the internet and
            share the URL with others.
          </p>
          <Button title="Try it now" color="primaryLight" rightIcon="true" />
        </div>
      </div>
    </section>
  );
}
