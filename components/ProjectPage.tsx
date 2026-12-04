import type { CSSProperties } from "react";
import type { Project } from "@/lib/projects";
import { ProjectProvider } from "./ProjectContext";
import { LeadProvider } from "./LeadModal";
import Header from "./Header";
import Hero from "./Hero";
import About from "./About";
import Units from "./Units";
import Payment from "./Payment";
import Lifestyle from "./Lifestyle";
import CtaBand from "./CtaBand";
import Location from "./Location";
import Brochure from "./Brochure";
import Gallery from "./Gallery";
import Developer from "./Developer";
import Faq from "./Faq";
import OtherProjects from "./OtherProjects";
import FinalCta from "./FinalCta";
import Footer from "./Footer";
import Floating from "./Floating";
import Cookie from "./Cookie";

export default function ProjectPage({ p }: { p: Project }) {
  const vars = Object.fromEntries(Object.entries(p.theme).map(([k, v]) => [`--color-${k}`, v])) as CSSProperties;
  return (
    <div style={vars} className="bg-cream text-ink">
      <ProjectProvider p={p}>
        <LeadProvider>
          <Header />
          <main>
            <Hero p={p} />
            <About p={p} />
            <Units p={p} />
            <Payment p={p} />
            <Lifestyle p={p} />
            <CtaBand p={p} />
            <Location p={p} />
            <Brochure p={p} />
            <Gallery p={p} />
            <Developer p={p} />
            <Faq p={p} />
            <OtherProjects p={p} />
            <FinalCta p={p} />
          </main>
          <Footer />
          <Floating />
          <Cookie />
        </LeadProvider>
      </ProjectProvider>
    </div>
  );
}
