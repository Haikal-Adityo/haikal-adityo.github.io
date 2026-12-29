import type { Metadata } from "next";
import { Deck, Sheet } from "@/components/Deck";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Intro } from "@/components/Intro";
import { MailDialog } from "@/components/MailDialog";
import { NotFound } from "@/components/NotFound";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: `Page not found | ${profile.name}`,
  alternates: { canonical: null },
};

/** GitHub Pages shows this for every address that does not exist. */
export default function NotFoundPage() {
  return (
    <>
      {/* Never plays here, but it tells the rest that the page is ready. */}
      <Intro />
      <Header home="/" />
      <main>
        <Deck>
          <Sheet>
            <NotFound />
          </Sheet>
          <Sheet id="contact">
            <Footer home="/" />
          </Sheet>
        </Deck>
      </main>
      <MailDialog />
    </>
  );
}
