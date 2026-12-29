"use client";

import dynamic from "next/dynamic";
import { type SubmitEvent, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { profile } from "@/data/profile";
import { canSend, sendMail, TooSoon } from "@/lib/mail";
import { hasMotion, morph } from "@/lib/morph";
import button from "./Button.module.css";
import styles from "./MailDialog.module.css";

const FoldText = dynamic(() => import("./react-bits/FoldText"), { ssr: false });

/** The button that grows into the window, and back. */
const NAME = "mail";

const topics = ["A full-stack role", "A freelance project", "Something else"];

const isVisible = (element: Element | null) =>
  Boolean(element?.checkVisibility({ visibilityProperty: true }));

const isOnScreen = (element: Element) => {
  const { top, bottom } = element.getBoundingClientRect();
  return isVisible(element) && bottom > 0 && top < innerHeight;
};

type Field = HTMLInputElement | HTMLTextAreaElement;

/** What is wrong with a field, in plain words. */
function problemWith(field: Field) {
  if (!field.value.trim()) {
    return {
      name: "Please add your name.",
      email: "Please add your email, so I can reply.",
      message: "Please write a short message.",
    }[field.name];
  }
  return field.validity.typeMismatch ? "That email address doesn’t look complete." : undefined;
}

/** Opened by anything with `data-mail`. The draft stays when it closes. */
export function MailDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement>(null);
  const [error, setError] = useState<{ text: string; field?: string } | null>(null);
  const [sending, setSending] = useState(false);
  const [sentTo, setSentTo] = useState<{ name: string } | null>(null);

  const fields = () =>
    ["name", "email", "message"].map(
      (name) => formRef.current!.elements.namedItem(name) as Field,
    );

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest<HTMLElement>("[data-mail]");
      const dialog = dialogRef.current;
      if (!link || !dialog || dialog.open) return;
      if (event.button || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      opener.current = link;
      if (isVisible(link)) link.style.viewTransitionName = NAME;
      const { finished } = morph(() => {
        link.style.viewTransitionName = "";
        dialog.style.viewTransitionName = NAME;
        flushSync(() => {
          setSentTo(null);
          setError(null);
        });
        dialog.showModal();
        fields()
          .find((field) => !field.value)
          ?.focus();
      });
      finished.then(() => {
        dialog.style.viewTransitionName = "";
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const close = () => {
    const dialog = dialogRef.current;
    if (!dialog?.open) return;
    // The button may be gone, like the one in the phone menu. Then it is the menu button.
    const target = isVisible(opener.current)
      ? opener.current
      : ([
          ...document.querySelectorAll<HTMLElement>('[data-mail], [aria-controls="menu"]'),
        ].find(isOnScreen) ?? null);
    dialog.style.viewTransitionName = NAME;
    const { finished } = morph(() => {
      dialog.close();
      dialog.style.viewTransitionName = "";
      if (!target) return;
      target.style.viewTransitionName = NAME;
      target.focus({ preventScroll: true });
    });
    finished.then(() => {
      if (target) target.style.viewTransitionName = "";
    });
  };

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    const wrong = fields().find(problemWith);
    if (wrong) {
      setError({ text: problemWith(wrong)!, field: wrong.name });
      wrong.focus();
      return;
    }
    const data = new FormData(event.currentTarget);
    const read = (name: string) => String(data.get(name) ?? "").trim();
    const mail = {
      topic: read("topic"),
      name: read("name"),
      email: read("email"),
      message: read("message"),
    };
    setError(null);
    setSending(true);
    try {
      // People do not see the "website" field, so only a bot fills it in.
      if (read("website")) throw new Error("Not sent");
      await sendMail(mail);
      morph(() => {
        flushSync(() => {
          setSending(false);
          setSentTo(mail);
        });
        fields()[2].value = "";
        doneRef.current?.focus();
      });
    } catch (reason) {
      setSending(false);
      setError({
        text:
          reason instanceof TooSoon
            ? "You just sent a message. Please wait half a minute before the next one."
            : `The message didn’t go through. Try again, or write to ${profile.email}.`,
      });
    }
  };

  const describe = (name: string) => ({
    "aria-invalid": error?.field === name || undefined,
    "aria-describedby": error?.field === name ? "mail-error" : undefined,
  });

  const thanks = sentTo && `Thanks, ${sentTo.name.split(/\s+/)[0]}.`;

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={sentTo ? "mail-thanks" : "mail-title"}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onPointerDown={(event) => {
        // The dark area around the window belongs to the dialog too.
        if (event.target !== event.currentTarget) return;
        const box = event.currentTarget.getBoundingClientRect();
        const { clientX: x, clientY: y } = event;
        if (x < box.left || x > box.right || y < box.top || y > box.bottom) close();
      }}
    >
      <form
        ref={formRef}
        className={styles.body}
        hidden={Boolean(sentTo)}
        noValidate
        onSubmit={submit}
        onInput={() => setError(null)}
      >
        <button className={styles.close} type="button" onClick={close}>
          Close
        </button>
        <h2 id="mail-title">Let’s collab</h2>

        <fieldset>
          <legend>What’s it about?</legend>
          {topics.map((topic, i) => (
            <label key={topic}>
              <input type="radio" name="topic" value={topic} defaultChecked={i === 0} />
              <span>{topic}</span>
            </label>
          ))}
        </fieldset>

        <div className={styles.pair}>
          <label>
            Your name
            <input name="name" autoComplete="name" required maxLength={80} {...describe("name")} />
          </label>
          <label>
            Your email
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={120}
              {...describe("email")}
            />
          </label>
        </div>
        <label>
          Message
          <textarea name="message" rows={5} required maxLength={3000} {...describe("message")} />
        </label>
        <div className={styles.trap} aria-hidden="true">
          <label>
            Leave this empty
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <p className={styles.error} id="mail-error" role="alert">
          {error?.text}
        </p>
        <div className={styles.send}>
          <button
            className={`${button.button} ${button.big}`}
            type="submit"
            disabled={!canSend}
            aria-disabled={sending || undefined}
          >
            {sending ? "Sending..." : "Send message"}
          </button>
          {!canSend && (
            <p>
              The form is switched off right now. Please write to{" "}
              <a href={`mailto:${profile.email}`}>{profile.email}</a>.
            </p>
          )}
        </div>
      </form>

      {sentTo && (
        <div className={styles.body}>
          <h2 id="mail-thanks">
            {hasMotion() ? (
              <FoldText text={thanks!} hinge="top" fontSize="inherit" fontWeight="inherit" />
            ) : (
              thanks
            )}
          </h2>
          <p className={styles.sent}>I’ve received your message.</p>
          <button
            ref={doneRef}
            className={`${button.button} ${button.big}`}
            type="button"
            onClick={close}
          >
            Back to the site
          </button>
        </div>
      )}
    </dialog>
  );
}
