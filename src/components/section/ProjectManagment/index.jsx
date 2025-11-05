import styles from "./index.module.scss";
import Button from "../../ui/Button";
import mainImage from "./main-image.svg";

export default function ProjectManagement() {
  return (
    <section className={styles.pm}>
      <div className={styles.container}>
        <div className={styles.pm__content}>
          <h1 className={styles.pm__title}>Project Management</h1>
          <p className={styles.pm__description}>
            Images, videos, PDFs and audio files are supported. Create math
            expressions and diagrams directly from the app. Take photos with the
            mobile app and save them to a note.
          </p>
          <Button title="Get Started" color="primaryLight" rightIcon="true" />
        </div>
        <div className={styles.pm__image}>
          <img src={mainImage} alt="Hero Images"></img>
        </div>
      </div>
    </section>
  );
}
