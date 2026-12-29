import { profile } from "@/data/profile";

/** Every "Let's collab" on the page. MailDialog opens on it. Without JavaScript it is an email link. */
export function CollabLink({ className }: { className?: string }) {
  return (
    <a className={className} href={`mailto:${profile.email}`} data-mail>
      Let’s collab
    </a>
  );
}
