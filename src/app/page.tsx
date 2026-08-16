import { Preloader } from "@/components/ui/Preloader";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Expertise } from "@/components/sections/Expertise";
import { TechArsenal } from "@/components/sections/TechArsenal";
import { Process } from "@/components/sections/Process";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      {/* Fullscreen Preloader */}
      <Preloader />

      {/* Main Sections */}
      <Hero />
      <Manifesto />
      <SelectedWork />
      <Expertise />
      <TechArsenal />
      <Process />
      <About />
      <Contact />
    </>
  );
}
