import { Suspense } from "react";
import { useTranslations } from "next-intl";

import Breakline from "@/common/components/elements/Breakline";
import PageHeading from "@/common/components/elements/PageHeading";
import About from "@/modules/about";
import Achievements from "@/modules/achievements";
import Projects from "@/modules/projects";
import Contact from "@/modules/contact";

import Introduction from "./Introduction";
import SkillList from "./SkillList";

const Home = () => {
  const tAbout = useTranslations("AboutPage");
  const tCert = useTranslations("AchievementsPage");
  const tProjects = useTranslations("ProjectsPage");
  const tContact = useTranslations("ContactPage");

  return (
    <div className="space-y-4">
      {/* 1. HOME SECTION */}
      <section id="home" className="scroll-mt-8">
        <div className="hidden lg:block">
          <Introduction />
          <Breakline className="my-8" />
        </div>
        <SkillList />
      </section>

      <Breakline className="my-12" />

      {/* 2. ABOUT SECTION */}
      <section id="about" className="scroll-mt-8">
        <PageHeading
          title={tAbout("title")}
          description={tAbout("description")}
        />
        <About />
      </section>

      <Breakline className="my-12" />

      {/* 3. CERTIFICATES SECTION */}
      <section id="certificates" className="scroll-mt-8">
        <PageHeading
          title={tCert("title")}
          description={tCert("description")}
        />
        <Suspense>
          <Achievements />
        </Suspense>
      </section>

      <Breakline className="my-12" />

      {/* 4. PROJECTS SECTION */}
      <section id="projects" className="scroll-mt-8">
        <PageHeading
          title={tProjects("title")}
          description={tProjects("description")}
        />
        <Projects />
      </section>

      <Breakline className="my-12" />

      {/* 5. CONTACT SECTION */}
      <section id="contact" className="scroll-mt-8 pb-6">
        <PageHeading
          title={tContact("title")}
          description={tContact("description")}
        />
        <Contact />
      </section>
    </div>
  );
};

export default Home;
