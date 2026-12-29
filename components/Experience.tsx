import { experience, profile } from "@/data/profile";
import button from "./Button.module.css";
import styles from "./Experience.module.css";
import { Title } from "./Title";

const look = `${button.button} ${button.big} ${styles.cv}`;

export function Experience() {
  return (
    <section className={styles.experience}>
      <div className={styles.head}>
        <Title text="Experience" />
        {profile.cvFile ? (
          <a className={look} href={profile.cvFile} download>
            Download CV
          </a>
        ) : (
          <button className={look} type="button" disabled>
            Download CV, coming soon
          </button>
        )}
      </div>
      <dl>
        {experience.map(({ place, role, dates }) => (
          <div key={place}>
            <dt>{place}</dt>
            <dd>{role}</dd>
            <dd className={styles.dates}>{dates}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
