import { Cutaway } from "@/components/Cutaway";
import { Deck, Sheet } from "@/components/Deck";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Intro } from "@/components/Intro";
import { MailDialog } from "@/components/MailDialog";
import { Peek } from "@/components/Peek";
import { ProjectList } from "@/components/ProjectList";
import { ProjectSheet } from "@/components/ProjectSheet";
import { SelectedWork } from "@/components/SelectedWork";
import { SheetControl } from "@/components/SheetControl";
import { Stack } from "@/components/Stack";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <Intro />
      <Header />
      <main>
        <Hero />
        <SelectedWork />
        <Deck>
          <Sheet>
            <Cutaway />
          </Sheet>
          <Sheet id="projects">
            <ProjectList />
          </Sheet>
          <Sheet id="stack">
            <Stack />
          </Sheet>
          <Sheet id="about">
            <Experience />
          </Sheet>
          <Sheet id="contact">
            <Footer />
          </Sheet>
        </Deck>
      </main>
      {projects.map((project) => (
        <ProjectSheet key={project.slug} project={project} />
      ))}
      <SheetControl />
      <Peek />
      <MailDialog />
    </>
  );
}
