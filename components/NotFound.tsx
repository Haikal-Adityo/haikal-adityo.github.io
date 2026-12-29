import { notFound } from "@/data/profile";
import button from "./Button.module.css";
import styles from "./NotFound.module.css";
import { NotFoundNumber } from "./NotFoundNumber";

export function NotFound() {
  return (
    <section className={styles.page}>
      <NotFoundNumber />
      <div className={styles.say}>
        <div>
          <h1>{notFound.title}</h1>
          <p>{notFound.text}</p>
        </div>
        {/* A normal link, so the home page starts fresh with its intro. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className={`${button.button} ${button.big}`} href="/">
          {notFound.link}
        </a>
      </div>
    </section>
  );
}
