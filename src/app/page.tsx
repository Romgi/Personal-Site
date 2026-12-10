import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { ExpandableText } from "@/components/sections/ExpandableText";
import { ExperienceCard } from "@/components/sections/ExperienceCard";
import { HomeHero } from "@/components/sections/HomeHero";
import { HorizontalRail } from "@/components/sections/HorizontalRail";
import { ModelTransition } from "@/components/sections/ModelTransition";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Container } from "@/components/ui/Container";
import { PortfolioImage } from "@/components/ui/PortfolioImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";
import { homeFeaturedProjects } from "@/data/projects";
import { macRi3dExperience, robotProjects } from "@/data/robotics";
import { musicAccomplishments, repertoire } from "@/data/music";

export const metadata: Metadata = {
  title: {
    absolute: `${profile.name} | Computer Science, Robotics, Trumpet`,
  },
};

const highlightActions: Record<string, string> = {
  "/projects": "View projects",
  "/projects#robotics": "View robotics",
  "/music": "View music",
};

export default function Home() {
  const featuredRobot = robotProjects[0];
  const featuredMusic =
    repertoire.find((item) => item.featured) ?? repertoire[0];

  return (
    <div className="home-page">
      <HomeHero
        name={profile.name}
        title={profile.title}
        tagline={profile.tagline}
      />

      <section className="home-featured">
        <Container>
          <div className="home-featured-heading">
            <SectionHeading
              title="Featured projects"
              description="RouteLab visualizes pathfinding algorithms. PC Turf helps a golf course maintenance team organize daily work."
            />
            <ButtonLink href="/projects" variant="ghost">
              View all projects
              <ArrowRight aria-hidden="true" size={16} />
            </ButtonLink>
          </div>
          <HorizontalRail variant="projects" label="Featured projects">
            {homeFeaturedProjects.map((project) => (
              <ProjectCard key={project.id} project={project} featured />
            ))}
          </HorizontalRail>
        </Container>
      </section>

      <section
        id="home-content"
        className="home-about section-block"
        data-tone="paper"
      >
        <Container>
          <div className="about-layout">
            <AnimatedSection className="about-introduction">
              <SectionHeading
                title="About Jonathan"
                description="Jonathan builds software, programs competition robots, and plays trumpet. His work emphasizes reliability, clear design, and disciplined execution."
              />
              <div className="mt-8">
                <ExpandableText
                  shortText={profile.about.short}
                  expandedText={profile.about.expanded}
                />
              </div>
            </AnimatedSection>
            <div className="home-highlights">
              {profile.highlights.map((item) => (
                <AnimatedSection key={item.title}>
                  <Link
                    href={item.href}
                    className="highlight-link group"
                    data-tone={
                      item.href === "/projects"
                        ? "blue"
                        : item.href === "/music"
                          ? "paper"
                          : "blue"
                    }
                  >
                    <div className="highlight-title">
                      <h3 className="mt-4 text-xl font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-blue-300">
                        {item.metric}
                      </p>
                    </div>
                    <div className="highlight-description">
                      <p className="mt-3 text-sm leading-6 text-slate-300">
                        {item.description}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-blue-200">
                        {highlightActions[item.href] ?? `View ${item.title}`}
                        <ArrowUpRight
                          aria-hidden="true"
                          size={16}
                          className="transition group-hover:translate-x-1"
                        />
                      </span>
                    </div>
                  </Link>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="home-robotics section-block">
        <Container>
          <div className="home-robotics-heading">
            <AnimatedSection>
              <SectionHeading
                title="FRC robotics software"
                description="Programming Lead for MAC Ri3D at McMaster University, alongside robot programming, autonomous path planning, vision, controls, and mentoring with FRC Teams 854 and 9062."
              />
              <div className="mt-8">
                <ButtonLink href="/projects#robotics" variant="secondary">
                  View robotics
                  <ArrowRight aria-hidden="true" size={16} />
                </ButtonLink>
              </div>
            </AnimatedSection>
            <Image
              src="/images/robotics/FIRSTCanada-logo.png"
              alt="FIRST Robotics Canada"
              width={1692}
              height={471}
              className="robotics-partner"
            />
          </div>
          <AnimatedSection>
            <article className="home-robotics-current">
              <Image
                src={macRi3dExperience.gameLogo}
                alt="MAC Ri3D — Robot in 3 Days"
                width={631}
                height={350}
                sizes="(max-width: 767px) 88vw, 320px"
                className="h-auto w-full rounded-lg"
              />
              <div>
                <h3 className="experience-title">
                  {macRi3dExperience.role} · MAC Ri3D
                </h3>
                <p className="mt-2 text-sm text-blue-200">
                  McMaster University · {macRi3dExperience.year}
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {macRi3dExperience.summary}
                </p>
                <ButtonLink
                  href="/projects#mac-ri3d"
                  variant="ghost"
                  className="mt-4"
                >
                  View MAC Ri3D experience
                  <ArrowRight aria-hidden="true" size={16} />
                </ButtonLink>
              </div>
            </article>
          </AnimatedSection>
          <ModelTransition
            kind="drive"
            image={featuredRobot.image}
            imageAlt={featuredRobot.imageAlt}
            eyebrow="Drivetrain / Team 854"
            title="Swerve drive"
            description="Each wheel steers and drives independently, so the robot can move sideways as it turns. Jonathan tuned Team 854’s drivetrain and built its autonomous routes with PathPlanner."
            href="/projects#854-software-lead-2025"
            linkLabel="Explore the 2025 season"
          />
          <AnimatedSection>
            <ExperienceCard
              title={featuredRobot.title}
              meta={featuredRobot.season}
              description={featuredRobot.description}
              bullets={featuredRobot.technicalHighlights}
              badges={["Java", "WPILib", "Controls", "Testing"]}
            />
          </AnimatedSection>
        </Container>
      </section>

      <section className="home-music section-block">
        <Container>
          <div className="home-music-layout">
            <AnimatedSection className="home-music-photo">
              <PortfolioImage
                src="/images/music/jlhb.jpeg"
                alt="Jonathan Graydon performing with the Jack Long National Honour Band"
                aspect="aspect-[4/5]"
              />
              <p className="media-caption">Jack Long National Honour Band</p>
            </AnimatedSection>
            <AnimatedSection>
              <SectionHeading
                title="Trumpet performance"
                description="Solo repertoire, honour bands, university ensembles, lead trumpet in jazz, and festival awards."
              />
              <div className="home-music-record" data-tone="paper">
                <h3 className="mt-3 text-xl font-semibold text-white">
                  {featuredMusic.title}
                </h3>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-blue-300">
                  From the repertoire
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {featuredMusic.description}
                </p>
              </div>
              <div className="home-music-record">
                <h3 className="mt-3 text-xl font-semibold text-white">
                  {musicAccomplishments[0].title}
                </h3>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-blue-300">
                  Performance accomplishment
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {musicAccomplishments[0].description}
                </p>
              </div>
              <div className="mt-8">
                <ButtonLink href="/music" variant="secondary">
                  View music
                  <ArrowRight aria-hidden="true" size={16} />
                </ButtonLink>
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </section>
    </div>
  );
}
