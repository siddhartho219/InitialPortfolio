import { Fragment } from "react";

import About from "@/components/about/About";
import Blog from "@/components/blog/Blog";
import Contact from "@/components/contact/Contact";
import Experience from "@/components/experience/Experience";
import Hero from "@/components/hero/Hero";
import ProjectGrid from "@/components/projects/ProjectGrid";
import Skills from "@/components/skills/Skills";
import { getPublishedBlogPosts } from "@/lib/getBlogs";
import { getFallbackSkillCards, getSkillCards } from "@/lib/getSkills";

export default async function Page() {
  const [remoteCards, blogPosts] = await Promise.all([
    getSkillCards(),
    getPublishedBlogPosts(4),
  ]);
  const skillCards =
    remoteCards && remoteCards.length > 0 ? remoteCards : getFallbackSkillCards();

  return (
    <Fragment>
      <Hero />
      <About />
      <Experience />
      <ProjectGrid />
      <Blog posts={blogPosts} />
      <Skills cards={skillCards} />
      <Contact />
    </Fragment>
  );
}
