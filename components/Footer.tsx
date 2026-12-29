import { ending, profile, sections } from "@/data/profile";
import { Blocks } from "./Blocks";
import button from "./Button.module.css";
import { Clock } from "./Clock";
import { CollabLink } from "./CollabLink";
import { CopyEmail } from "./CopyEmail";
import styles from "./Footer.module.css";
import { FooterName } from "./FooterName";
import { Title } from "./Title";

/** `home` goes in front of the section links, for a page that does not have the sections. */
export function Footer({ home = "" }: { home?: string }) {
  return (
    <section className={styles.end} aria-labelledby="contact-title">
      <div className={styles.top}>
        <Title id="contact-title" text={ending.title} />
        <p>{ending.text}</p>
        <CollabLink className={`${button.button} ${button.big} ${button.onBlue}`} />
      </div>
      <Blocks className={styles.blocks} />
      <div className={styles.place}>
        {profile.location}
        <Clock />
      </div>
      <nav className={styles.pages} aria-label="Footer">
        {sections.map(({ label, href }) => (
          <a key={href} href={home + href}>
            {label}
          </a>
        ))}
      </nav>
      <div className={styles.links}>
        <a href={profile.github}>GitHub</a>
        <a href={profile.linkedin}>LinkedIn</a>
        <CopyEmail email={profile.email} />
      </div>
      <FooterName firstName={profile.firstName} lastName={profile.lastName} />
    </section>
  );
}
