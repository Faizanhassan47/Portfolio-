import { Preloader } from "@/components/layout/Preloader";
import { Chapter01Hero } from "@/components/sections/Chapter01Hero";
import { Chapter02Manifesto } from "@/components/sections/Chapter02Manifesto";
import { Chapter03SelectedWork } from "@/components/sections/Chapter03SelectedWork";
import { Chapter04DeveloperLab } from "@/components/sections/Chapter04DeveloperLab";
import { Chapter05About } from "@/components/sections/Chapter05About";
import { Chapter06Expertise } from "@/components/sections/Chapter06Expertise";
import { Chapter07Process } from "@/components/sections/Chapter07Process";
import { Chapter08Contact } from "@/components/sections/Chapter08Contact";

export default function Home() {
  return (
    <>
      <Preloader />
      
      <Chapter01Hero />
      <Chapter02Manifesto />
      <Chapter03SelectedWork />
      <Chapter04DeveloperLab />
      <Chapter05About />
      <Chapter06Expertise />
      <Chapter07Process />
      <Chapter08Contact />
    </>
  );
}
