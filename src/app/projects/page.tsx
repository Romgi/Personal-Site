import { ArrowDownRight, ArrowRight, Trophy } from "lucide-react";
import Image from "next/image";

import { ModelTransition } from "@/components/sections/ModelTransition";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { ProjectsExplorer } from "@/components/sections/ProjectsExplorer";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { CinematicHero } from "@/components/sections/CinematicHero";
import { PortfolioImage } from "@/components/ui/PortfolioImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillBadge } from "@/components/ui/SkillBadge";
import { featuredProjects, projects, projectTags } from "@/data/projects";
import {
  roboticsExperiences,
  roboticsOverview,
  roboticsSkills,
} from "@/data/robotics";
import { createPageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata = createPageMetadata({
  title: "Computer Science Projects",
  description:
    "Software, web development, data, and algorithm projects, plus FRC robotics experience, by Jonathan Graydon.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <div className="projects-page">
      <CinematicHero
        variant="projects"
        title="Projects"
        subtitle="Software & robotics"
        description="Web applications, robot software, games, coursework, and tools. Explore the technical details, technologies, and available code or demos for each project."
        contentHref="#featured-projects"
      >
        <ButtonLink href="/projects#featured-projects" variant="primary">
          Explore the projects <ArrowRight size={18} aria-hidden="true" />
        </ButtonLink>
      </CinematicHero>
      <div className="page-intro-tools">
        <Container>
          <div className="project-census">
            <div className="census-item">
              <p className="text-2xl font-semibold tracking-tight text-white">
                {projects.length}
              </p>
              <p className="mt-1 text-sm text-slate-400">Projects</p>
            </div>
            <div className="census-item">
              <p className="text-2xl font-semibold tracking-tight text-white">
                {featuredProjects.length}
              </p>
              <p className="mt-1 text-sm text-slate-400">Featured projects</p>
            </div>
            <div className="census-item">
              <p className="text-2xl font-semibold tracking-tight text-white">
                {projectTags.length}
              </p>
              <p className="mt-1 text-sm text-slate-400">Project categories</p>
            </div>
          </div>
          <nav className="chapter-links" aria-label="Project sections">
            <a href="#featured-projects">
              Featured work
              <ArrowDownRight size={18} aria-hidden="true" />
            </a>
            <a href="#all-projects">
              Explore all projects
              <ArrowDownRight size={18} aria-hidden="true" />
            </a>
            <a href="#robotics">
              Robotics experience
              <ArrowDownRight size={18} aria-hidden="true" />
            </a>
          </nav>
        </Container>
      </div>

      <section id="featured-projects" className="py-20 sm:py-24">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading title="Featured projects" />
            <ButtonLink href="/resume" variant="ghost" className="self-start">
              View resume
              <ArrowRight aria-hidden="true" size={16} />
            </ButtonLink>
          </div>
          <div className="featured-projects featured-project-collection">
            {featuredProjects.map((project) =>
              project.id === "apriltag-studio" &&
              project.downloadUrl &&
              project.githubUrl ? (
                <div className="featured-project-model" key={project.id}>
                  <ModelTransition
                    kind="vision"
                    image={project.image}
                    imageAlt={project.imageAlt}
                    eyebrow="Computer vision / OpenCV"
                    title={project.title}
                    description="Point a webcam at a printed tag to measure its position and orientation in 3D. Detection and calibration run locally on Windows."
                    href={project.downloadUrl}
                    linkLabel="Get the Windows app"
                    secondaryLink={{
                      href: project.githubUrl,
                      label: "View source",
                    }}
                  />
                </div>
              ) : (
                <AnimatedSection key={project.id}>
                  <ProjectCard project={project} featured />
                </AnimatedSection>
              ),
            )}
          </div>
        </Container>
      </section>

      <section
        id="all-projects"
        className="border-t border-white/10 bg-white/[0.025] py-20 sm:py-24"
      >
        <Container>
          <AnimatedSection>
            <SectionHeading
              title="All projects"
              description="Search by name, technology, or keyword, or choose a project category."
            />
            <div className="mt-10">
              <ProjectsExplorer projects={projects} tags={projectTags} />
            </div>
          </AnimatedSection>
        </Container>
      </section>

      <section
        id="robotics"
        className="scroll-mt-24 border-t border-white/10 py-20 sm:py-24"
      >
        <Container>
          <div
            data-robotics-scene
            className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center"
          >
            <AnimatedSection>
              <SectionHeading
                title={roboticsOverview.title}
                description={roboticsOverview.description}
              />
              <div className="mt-8 flex flex-wrap gap-2">
                {roboticsSkills.map((skill) => (
                  <SkillBadge key={skill}>{skill}</SkillBadge>
                ))}
              </div>
            </AnimatedSection>
            <div data-robotics-scene-media className="relative">
              <PortfolioImage
                src={roboticsOverview.image}
                alt={roboticsOverview.imageAlt}
                aspect="aspect-[4/3]"
                sizes="(max-width: 1023px) 100vw, 50vw"
              />
              <span
                data-robotics-field-scan
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-px bg-blue-200 opacity-0"
              />
            </div>
          </div>

          <div data-robotics-experiences className="mt-16">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="self-start lg:sticky lg:top-28">
                <SectionHeading
                  title="Programming, leadership & mentoring"
                  description="From programming with the Iron Bears and mentoring Critical Circuits to leading programming for MAC Ri3D at McMaster University."
                />
                <div
                  data-robotics-visual
                  aria-hidden="true"
                  className="robotics-instrument relative mt-8 hidden overflow-hidden lg:block lg:h-[calc(100svh-22rem)] lg:min-h-96"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-[0.1] [background-image:linear-gradient(rgba(96,141,255,0.24)_1px,transparent_1px),linear-gradient(90deg,rgba(96,141,255,0.16)_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(120%_100%_at_50%_0%,black_35%,transparent_85%)]"
                  />
                  {roboticsExperiences.map((experience, index) => (
                    <div
                      key={experience.id}
                      data-robotics-logo
                      data-hud-year={experience.year}
                      className={cn(
                        "absolute inset-x-8 bottom-28 top-8",
                        index > 0 && "opacity-0",
                      )}
                    >
                      <Image
                        src={experience.gameLogo}
                        alt=""
                        fill
                        sizes="(max-width: 1024px) 0px, 40vw"
                        className={cn(
                          "object-contain",
                          experience.gameLogoInvert && "invert",
                        )}
                      />
                    </div>
                  ))}
                  <div
                    data-robotics-scanline
                    className="absolute inset-x-0 top-0 h-10 -translate-y-1/2 bg-[linear-gradient(180deg,transparent,rgba(96,141,255,0.4),transparent)] opacity-0"
                  />
                  <div className="robotics-caption-panel absolute inset-x-0 bottom-0 grid p-5 pt-16">
                    {roboticsExperiences.map((experience, index) => (
                      <div
                        key={experience.id}
                        data-robotics-caption
                        data-hud-year={experience.year}
                        className={cn(
                          "[grid-area:1/1]",
                          index > 0 && "opacity-0",
                        )}
                      >
                        <p className="font-mono text-5xl font-semibold tracking-tight text-white">
                          {experience.year}
                        </p>
                        <p className="mt-2 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-blue-200">
                          {experience.teamName} - {experience.role}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid gap-6">
                {roboticsExperiences.map((experience) => (
                  <AnimatedSection key={experience.id}>
                    <article
                      id={experience.id}
                      data-robotics-entry
                      data-hud-year={experience.year}
                      data-hud-label={`${experience.teamName} - ${experience.role}`}
                      className="robotics-entry scroll-mt-28"
                    >
                      <div className="relative aspect-[3/2]">
                        <Image
                          src={experience.image}
                          alt={experience.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 55vw"
                          className={
                            experience.imageFit === "contain"
                              ? "object-contain"
                              : "object-cover"
                          }
                        />
                        {experience.imageFit !== "contain" && (
                          <span className="absolute left-4 top-4 rounded-md bg-background px-2.5 py-1 text-xs font-medium text-foreground">
                            {experience.year} - {experience.seasonName}
                          </span>
                        )}
                      </div>
                      <div className="p-5 sm:p-6">
                        {experience.imageFit === "contain" && (
                          <p className="mb-3 text-sm text-blue-200">
                            {experience.year} · {experience.seasonName}
                          </p>
                        )}
                        <div className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between sm:gap-4">
                          <h3 className="text-lg font-semibold text-white">
                            {experience.role}
                          </h3>
                          <p className="font-mono text-xs font-medium tracking-wide text-blue-200">
                            {experience.teamName}
                          </p>
                        </div>
                        <p className="mt-3 text-sm leading-6 text-slate-300">
                          {experience.summary}
                        </p>
                        <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-400">
                          {experience.responsibilities.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                        {experience.achievements?.map((achievement) => (
                          <p
                            key={achievement}
                            className="mt-4 inline-flex items-center gap-2 rounded-md border border-blue-300/25 bg-blue-500/10 px-3 py-2 text-sm font-medium text-blue-100"
                          >
                            <Trophy
                              aria-hidden="true"
                              size={15}
                              className="shrink-0 text-blue-300"
                            />
                            {achievement}
                          </p>
                        ))}
                        <div className="mt-4 flex flex-wrap gap-2">
                          {experience.technologies.map((tech) => (
                            <SkillBadge key={tech}>{tech}</SkillBadge>
                          ))}
                        </div>
                      </div>
                    </article>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
