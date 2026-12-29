export type Mail = { topic: string; name: string; email: string; message: string };

const service = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const template = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

/** False until the three values in .env.example are filled in. */
export const canSend = Boolean(service && template && publicKey);

export class TooSoon extends Error {}

const LAST_SENT = "mail-sent-at";
const PAUSE = 30_000;

/** When the last message went out. A private window may refuse storage, so then there is no pause. */
const lastSent = {
  get: () => {
    try {
      return Number(localStorage.getItem(LAST_SENT));
    } catch {
      return 0;
    }
  },
  setNow: () => {
    try {
      localStorage.setItem(LAST_SENT, String(Date.now()));
    } catch {}
  },
};

/**
 * Sends a message with EmailJS. The template can use {{name}}, {{email}},
 * {{message}}, {{topic}} and {{title}}. Set its "Reply To" to {{email}}.
 * The pause is our own, because the one in EmailJS also starts when sending fails.
 */
export async function sendMail(mail: Mail) {
  if (!service || !template || !publicKey) throw new Error("EmailJS is not set up");
  if (Date.now() - lastSent.get() < PAUSE) throw new TooSoon();
  const { EmailJSResponseStatus, send } = await import("@emailjs/browser");
  try {
    await send(service, template, { ...mail, title: mail.topic }, { publicKey });
  } catch (error) {
    if (error instanceof EmailJSResponseStatus) {
      console.error(`EmailJS answered ${error.status}: ${error.text}`);
    }
    throw error;
  }
  lastSent.setNow();
}
