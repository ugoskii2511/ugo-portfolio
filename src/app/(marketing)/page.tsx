import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { Hero } from "@/components/home/hero";
import { CapabilityList } from "@/components/home/capabilities";
import { ProcessTimeline } from "@/components/home/process";
import { StackGrid } from "@/components/home/stack-grid";
import { Testimonials } from "@/components/home/testimonials";
import { FinalCta } from "@/components/home/final-cta";
import { PromoSpotlight } from "@/components/home/promo-spotlight";
import { SolutionsOverview } from "@/components/home/solutions-overview";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { LogoMark } from "@/components/site/logo";
import { FOUNDER, SITE_NAME } from "@/lib/site";
import { ProjectFeature } from "@/components/work/project-feature";
import { SectionIntro } from "@/components/site/section-intro";
import { Wrap } from "@/components/site/wrap";
import { LinkButton } from "@/components/site/button";
import { Reveal } from "@/components/reveal";
import { CAPABILITIES } from "@/lib/capabilities";
import { getShowcaseProjects } from "@/lib/projects";
import { buildVerifiedStack } from "@/lib/stack";
import {
  DEFAULT_ABOUT_BIO,
  DEFAULT_AVAILABILITY,
  DEFAULT_CONTACT_EMAIL,
  DEFAULT_HERO_HEADLINE,
  DEFAULT_HERO_INTRO,
  getSettings,
  getTestimonials,
} from "@/lib/content";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const HOME_FEATURE_COUNT = 5;

export default async function HomePage() {
  const [projects, settings, processSteps] = await Promise.all([
    getShowcaseProjects(),
    getSettings(),
    prisma.processStep.findMany({ orderBy: { order: "asc" } }),
  ]);
  const reviewsVisible = settings?.reviewsSectionShown ?? true;
  const testimonials = reviewsVisible ? await getTestimonials(projects) : [];

  const featured = projects.slice(0, HOME_FEATURE_COUNT);
  const consoleProjects = projects
    .filter((project) => project.imageUrl)
    .slice(0, 4)
    .map((project) => ({
      slug: project.slug,
      name: project.name,
      category: project.category,
      stack: project.stack,
      domain: project.domain,
      imageUrl: project.imageUrl as string,
    }));
  const projectNames = Object.fromEntries(projects.map((project) => [project.slug, project.name]));
  const { verified, toolkit } = buildVerifiedStack(projects.map((project) => project.stack));
  const bioLead = (settings?.aboutBio ?? DEFAULT_ABOUT_BIO).split(/\n\s*\n/)[0]?.trim();

  return (
    <>
      <Hero
        availabilityStatus={settings?.availabilityStatus ?? DEFAULT_AVAILABILITY}
        heroHeadline={settings?.heroHeadline ?? DEFAULT_HERO_HEADLINE}
        heroIntro={settings?.heroIntro ?? DEFAULT_HERO_INTRO}
        consoleProjects={consoleProjects}
      />

      {projects.length > 0 && (
        <div aria-hidden className="marquee-host overflow-hidden border-y border-line py-5">
          <div className="marquee flex w-max gap-12 whitespace-nowrap">
            {[...projects, ...projects].map((project, index) => (
              <span key={`${project.id}-${index}`} className="flex items-center gap-12 text-sm text-faint">
                <span>
                  <span className="text-muted">{project.name}</span>
                  <span className="ml-3 font-mono text-[0.68rem] uppercase tracking-[0.14em]">{project.category}</span>
                </span>
                <span className="text-accent/60">/</span>
              </span>
            ))}
          </div>
        </div>
      )}

      <PromoSpotlight />

      <section aria-labelledby="capabilities-title" className="py-24 sm:py-32">
        <Wrap>
          <SectionIntro
            index="01"
            label="Our services"
            title={<span id="capabilities-title">We don&apos;t just build websites. We engineer digital solutions.</span>}
            description="Seven disciplines under one roof, so the website, the platform behind it and the automation around it are designed to work together."
          />
          <div className="mt-14 lg:mt-20">
            <CapabilityList capabilities={CAPABILITIES} projectNames={projectNames} />
          </div>
          <div className="mt-10">
            <LinkButton href="/services" variant="secondary">
              Explore all services
            </LinkButton>
          </div>
        </Wrap>
      </section>

      <SolutionsOverview />

      {featured.length > 0 && (
        <section id="work" aria-labelledby="work-title" className="scroll-mt-20 pb-24 sm:pb-32">
          <Wrap>
            <SectionIntro
              index="02"
              label="Our projects"
              title={<span id="work-title">Selected work, live and in use.</span>}
              description="Platforms, stores and websites delivered for real businesses and organisations."
              action={
                <LinkButton href="/work" variant="secondary">
                  All projects ({projects.length})
                </LinkButton>
              }
            />
            <div className="mt-14 flex flex-col gap-6 lg:mt-20 lg:gap-10">
              {featured.map((project, index) => (
                <ProjectFeature key={project.id} project={project} index={index} total={featured.length} />
              ))}
            </div>
          </Wrap>
        </section>
      )}

      <section aria-labelledby="why-title" className="border-t border-line py-24 sm:py-32">
        <Wrap>
          <SectionIntro
            index="03"
            label="Why choose us"
            title={<span id="why-title">A technology partner, not just a vendor.</span>}
            description="What every Elite Tech Solutions client can count on, from the first conversation to long after launch."
          />
          <div className="mt-14 lg:mt-20">
            <WhyChooseUs />
          </div>
        </Wrap>
      </section>

      {processSteps.length > 0 && (
        <section aria-labelledby="process-title" className="border-t border-line py-24 sm:py-32">
          <Wrap>
            <SectionIntro
              index="04"
              label="How we work"
              title={<span id="process-title">From first conversation to production.</span>}
              description="A clear path with no black boxes. You always know what's happening, what's next, and why."
            />
            <div className="mt-14 lg:mt-20">
              <ProcessTimeline steps={processSteps} />
            </div>
          </Wrap>
        </section>
      )}

      <section aria-labelledby="about-title" className="border-t border-line py-24 sm:py-32">
        <Wrap className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-3">
            <p className="label-mono flex items-center gap-3">
              <span className="text-accent-bright">05</span>
              <span aria-hidden className="h-px w-6 bg-line-strong" />
              About us
            </p>
          </Reveal>
          <Reveal className="lg:col-span-9">
            <h2 id="about-title" className="display text-balance text-[2.5rem] sm:text-5xl lg:text-6xl">
              {SITE_NAME}.
              <span className="block text-muted">Innovation. Engineering. Excellence.</span>
            </h2>
            <div className="mt-10 grid gap-10 md:grid-cols-2">
              <div>
                <p className="text-pretty text-lg leading-relaxed text-fg/85">{bioLead}</p>
                <div className="mt-8 flex items-center gap-4 border-t border-line pt-6">
                  <LogoMark className="h-11 w-11" />
                  <div>
                    <p className="font-medium">{FOUNDER.name}</p>
                    <p className="font-mono text-xs text-faint">{FOUNDER.role}</p>
                  </div>
                </div>
              </div>
              <dl className="grid grid-cols-2 content-start gap-x-6 gap-y-6 border-t border-line pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                {[
                  ["What we do", "Websites, apps, AI & custom software"],
                  ["Who we serve", "Businesses, organisations & founders"],
                  ["Headquarters", "Abuja, Nigeria"],
                  ["Clients", "Worldwide, remote-first"],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="label-mono">{label}</dt>
                    <dd className="mt-1.5 text-sm">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <LinkButton href="/about" variant="secondary" className="mt-10">
              More about the company
            </LinkButton>
          </Reveal>
        </Wrap>
      </section>

      <section aria-labelledby="stack-title" className="border-t border-line py-24 sm:py-32">
        <Wrap>
          <SectionIntro
            index="06"
            label="Technology"
            title={<span id="stack-title">Modern tools with a track record.</span>}
            description="Counted from what's actually running in delivered projects, and in this site."
          />
          <div className="mt-14 lg:mt-20">
            <StackGrid verified={verified} toolkit={toolkit} />
          </div>
        </Wrap>
      </section>

      {testimonials.length > 0 && (
        <section aria-labelledby="reviews-title" className="border-t border-line py-24 sm:py-32">
          <Wrap>
            <SectionIntro
              index="07"
              label="Client words"
              title={<span id="reviews-title">In their words.</span>}
              action={
                <LinkButton href="/reviews" variant="secondary">
                  All reviews
                </LinkButton>
              }
            />
            <div className="mt-14 lg:mt-20">
              <Testimonials reviews={testimonials} />
            </div>
          </Wrap>
        </section>
      )}

      <FinalCta contactEmail={settings?.contactEmail ?? DEFAULT_CONTACT_EMAIL} />
    </>
  );
}
