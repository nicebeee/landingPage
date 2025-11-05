import { ReactComponent as LogoIcon } from "../../../assets/icons/logo.svg";
import Nav from "../../common/Nav";
import Button from "../../ui/Button/index.jsx";
import styles from "./index.module.scss";
import { Link } from "react-router-dom";
export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.header__logo}>
          <LogoIcon width={37} height={29} />
          <p>whitepace</p>
        </Link>

        <div className={styles.header__componenst}>
          <div className={styles.actionNav}>
            <Nav />
          </div>
          <div className={styles.actionBtns}>
            <Button title="Login" color="secondaryYello" />
            <Button
              title="Try Whitepace free"
              color="primaryLight"
              rightIcon="true"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
