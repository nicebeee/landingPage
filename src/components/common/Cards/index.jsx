import styles from "./index.module.scss";
import { ReactComponent as Icon } from "./Icon.svg";
import { useState } from "react";

const cardInfo = [
  {
    title: "Free",
    price: "$0",
    description: "Capture ideas and find them quickly",
    features: [
      "Sync unlimited devices",
      "10 GB monthly uploads",
      "200 MB max. note size",
      "Customize Home dashboard",
      "Connect primary Google Calendar",
      "Add due dates, reminders..",
    ],
  },
  {
    title: "Personal",
    price: "$11.99",
    description: "Keep home and family on track",
    features: [
      "Sync unlimited devices",
      "10 GB monthly uploads",
      "200 MB max. note size",
      "Customize Home dashboard",
      "Connect primary Google Calendar",
      "Add due dates, reminders..",
    ],
    isActive: true,
  },
  {
    title: "Organization",
    price: "$49.99",
    description: "Capture ideas and find them quickly",
    features: [
      "Sync unlimited devices",
      "10 GB monthly uploads",
      "200 MB max. note size",
      "Customize Home dashboard",
      "Connect primary Google Calendar",
      "Add due dates, reminders..",
    ],
  },
];

export default function Cards() {
  const [activeIndex, setActiveIndex] = useState(1);

  const handleActiveCard = (index) => {
    setActiveIndex(index);
  };

  return (
    <div className={styles.card__container}>
      {cardInfo.map((card, i) => (
        <div
          key={i}
          className={`${styles.card} ${activeIndex === i ? styles.active : ""}`}
        >
          {activeIndex === i}
          <h2 className={styles.card__title}>{card.title}</h2>
          <p className={styles.card__price}>{card.price}</p>
          <p className={styles.card__description}>{card.description}</p>

          <ul className={styles.card__features}>
            {card.features.map((feature, idx) => (
              <li key={idx} className={styles.card__feature}>
                <Icon className={styles.card__icon} />

                {feature}
              </li>
            ))}
          </ul>

          <button
            onClick={() => handleActiveCard(i)}
            className={`${styles.card__button} ${
              activeIndex === i ? styles.buttonActive : ""
            }`}
          >
            Get Started
          </button>
        </div>
      ))}
    </div>
  );
}
