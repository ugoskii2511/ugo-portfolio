import type { Metadata } from "next";
import { Compass, Eye, Target } from "lucide-react";
import { prisma } from "@/lib/db";
import { Wrap } from "@/components/site/wrap";
import { SectionIntro } from "@/components/site/section-intro";
import { LinkButton } from "@/components/site/button";
import { BookButton } from "@/components/site/book-button";
import { LogoMark } from "@/components/site/logo";
import { Reveal } from "@/components/reveal";
import { StackGrid } from "@/components/home/stack-grid";
import { ProcessTimeline } from "@/components/home/process";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { FaqSection } from "@/components/about/faq-section";
import { FinalCta } from "@/components/home/final-cta";
import { getShowcaseProjects } from "@/lib/projects";
import { buildVerifiedStack } from "@/lib/stack";
import { FOUNDER, SITE_NAME, SITE_SHORT_NAME, SITE_TAGLINE } from "@/lib/site";
import { DEFAULT_ABOUT_BIO, DEFAULT_AVAILABILITY, DEFAULT_CONTACT_EMAIL, getSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Elite Tech Solutions (ETS) is a technology company in Abuja, Nigeria. We build websites, web apps and mobile apps, and create graphic design, motion graphics videos and 3D animated videos. Founded by Ugochukwu Chukwu Christian.",
  alternates: { canonical: "/about" },
};

const PILLARS = [
  {
    icon: Eye,
    title: "Our vision",
    body: "To be the technology partner businesses across Africa and beyond trust to build the systems they run on.",
  },
  {
    icon: Target,
    title: "Our mission",
    body: "To engineer reliable, well-designed digital solutions that help businesses operate efficiently, reach more customers and compete with confidence.",
  },
  {
    icon: Compass,
    title: "Our approach",
    body: "Understand the business first, then design and engineer the simplest solution that solves the real problem, and support it long after launch.",
  },
];

const PRINCIPLES = [
  {
    title: "Understand it before building it",
    body: "The first job is the problem, not the code. Goals, users and constraints come before any technology decision.",
  },
  {
    title: "Communicate clearly and often",
    body: "Regular updates in plain language. You always know what's happening, what's next, and why.",
  },
  {
    title: "Built to last and to hand over",
    body: "Clean, structured, documented code that you own outright, easy for any engineer to maintain and extend.",
  },
  {
    title: "Security from day one",
    body: "Authentication, data and payments are handled carefully from the start, not patched in at the end.",
  },
];

export default async function AboutPage() {
  const [settings, projects, approvedReviews, processSteps, faqs] = await Promise.all([
    getSettings(),
    getShowcaseProjects(),
    prisma.review.findMany({ where: { status: "APPROVED" }, select: { rating: true } }),
    prisma.processStep.findMany({ orderBy: { order: "asc" } }),
    prisma.faqItem.findMany({ orderBy: { order: "asc" } }),
  ]);

  const bioParagraphs = (settings?.aboutBio ?? DEFAULT_ABOUT_BIO)
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
  const { verified, toolkit } = buildVerifiedStack(projects.map((project) => project.stack));

  const reviewsVisible = settings?.reviewsSectionShown ?? true;
  const reviewCount = settings?.clientReviewsOverride ?? approvedReviews.length;
  const computedRating =
    approvedReviews.length > 0
      ? approvedReviews.reduce((sum, review) => sum + review.rating, 0) / approvedReviews.length
      : null;
  const averageRating = settings?.averageRatingOverride ?? computedRating;

  const facts: [string, string][] = [
    ["Portfolio projects", String(projects.length)],
    ...(reviewsVisible && reviewCount > 0 ? ([["Client reviews", String(reviewCount)]] as [string, string][]) : []),
    ...(reviewsVisible && averageRating !== null
      ? ([["Average rating", `${averageRating.toFixed(1)} / 5`]] as [string, string][])
      : []),
  ];

  return (
    <>
      <section className="relative isolate overflow-hidden pb-20 pt-16 sm:pt-24">
        <div aria-hidden className="blueprint-grid absolute inset-x-0 top-0 -z-10 h-[36rem] opacity-60" />
        <div aria-hidden className="accent-glow absolute -left-40 top-0 -z-10 h-[34rem] w-[34rem] opacity-60" />
        <Wrap className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="label-mono reveal-up">About us</p>
            <h1 className="display reveal-up mt-6 text-balance text-[2.9rem] sm:text-7xl" style={{ animationDelay: "80ms" }}>
              {SITE_NAME}
            </h1>
            <p
              className="reveal-up mt-6 max-w-xl text-pretty text-xl leading-relaxed text-muted"
              style={{ animationDelay: "160ms" }}
            >
              A technology company engineering digital solutions that help businesses operate, grow and compete.
            </p>
          </div>

          <div className="reveal-up lg:col-span-5" style={{ animationDelay: "240ms" }}>
            <div className="edge relative rounded-[1.4rem]">
              <div className="flex items-center gap-4 border-b border-line p-5">
                <LogoMark className="h-12 w-12" />
                <div>
                  <p className="font-medium">
                    {SITE_NAME} ({SITE_SHORT_NAME})
                  </p>
                  <p className="font-mono text-xs text-faint">{settings?.siteTagline ?? SITE_TAGLINE}</p>
                </div>
              </div>
              <dl className="divide-y divide-line font-mono text-xs">
                {[
                  ["Founder", FOUNDER.name],
                  ["Headquarters", "Abuja, Nigeria"],
                  ["Serving", "Businesses & founders, worldwide"],
                  ["Status", settings?.availabilityStatus ?? DEFAULT_AVAILABILITY],
                ].map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-3 px-5 py-3.5">
                    <dt className="text-faint">{label}</dt>
                    <dd className="text-fg/85">
                      {label === "Status" && <span className="live-dot mr-2 inline-block align-middle" aria-hidden />}
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-wrap gap-2 border-t border-line p-5">
                <BookButton>Start a Project</BookButton>
                <LinkButton href="/work" variant="secondary">
                  Explore Our Work
                </LinkButton>
              </div>
            </div>
          </div>
        </Wrap>
      </section>

      <section aria-labelledby="story-title" className="border-t border-line py-20 sm:py-28">
        <Wrap className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <h2 id="story-title" className="label-mono">
              Who we are
            </h2>
          </Reveal>
          <Reveal className="space-y-6 lg:col-span-8">
            {bioParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? "text-pretty text-2xl leading-snug tracking-tight text-fg sm:text-3xl"
                    : "text-pretty text-lg leading-relaxed text-muted"
                }
              >
                {paragraph}
              </p>
            ))}
            {facts.length > 0 && (
              <dl className="!mt-12 grid grid-cols-3 gap-6 border-t border-line pt-8">
                {facts.map(([label, value]) => (
                  <div key={label} className="flex flex-col-reverse">
                    <dt className="label-mono mt-2">{label}</dt>
                    <dd className="display text-3xl sm:text-4xl">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </Reveal>
        </Wrap>
      </section>

      <section aria-labelledby="pillars-title" className="border-t border-line py-20 sm:py-28">
        <Wrap>
          <SectionIntro
            index="01"
            label="Vision & mission"
            title={<span id="pillars-title">Technology that solves real business problems.</span>}
          />
          <ul className="mt-14 grid gap-4 md:grid-cols-3">
            {PILLARS.map((pillar, index) => (
              <Reveal as="li" key={pillar.title} delay={index * 70} className="edge relative rounded-[1.25rem] p-7 sm:p-8">
                <span
                  aria-hidden
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/30 bg-accent-soft text-accent-bright"
                >
                  <pillar.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">{pillar.title}</h3>
                <p className="mt-2 text-pretty leading-relaxed text-muted">{pillar.body}</p>
              </Reveal>
            ))}
          </ul>
        </Wrap>
      </section>

      <section aria-labelledby="founder-title" className="border-t border-line py-20 sm:py-28">
        <Wrap className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <p className="label-mono flex items-center gap-3">
              <span className="text-accent-bright">02</span>
              <span aria-hidden className="h-px w-6 bg-line-strong" />
              Leadership
            </p>
          </Reveal>
          <Reveal className="lg:col-span-9">
            <div className="edge relative grid gap-8 rounded-[1.4rem] p-7 sm:grid-cols-[auto_minmax(0,1fr)] sm:p-10">
              <span
                aria-hidden
                className="flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3a63f0] to-[#1c3cb8] text-3xl font-semibold tracking-tight text-white"
              >
                UC
              </span>
              <div>
                <p className="label-mono">{FOUNDER.role}</p>
                <h2 id="founder-title" className="display mt-3 text-3xl sm:text-4xl">
                  {FOUNDER.name}
                </h2>
                <p className="mt-5 max-w-2xl text-pretty leading-relaxed text-muted">
                  Ugochukwu founded {SITE_NAME} to give businesses a technology partner that takes ownership of the
                  whole solution, from the interface customers see to the databases, payments and infrastructure
                  underneath. As Lead Developer, he oversees the architecture and engineering of every project the
                  company delivers.
                </p>
              </div>
            </div>
          </Reveal>
        </Wrap>
      </section>

      <section aria-labelledby="principles-title" className="border-t border-line py-20 sm:py-28">
        <Wrap>
          <SectionIntro index="03" label="Our principles" title={<span id="principles-title">How we work.</span>} />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-[1.25rem] border border-line bg-line sm:grid-cols-2">
            {PRINCIPLES.map((principle, index) => (
              <Reveal as="li" key={principle.title} delay={index * 60} className="bg-canvas p-7 sm:p-9">
                <p className="font-mono text-xs text-accent-bright">0{index + 1}</p>
                <h3 className="mt-5 text-xl font-semibold tracking-tight">{principle.title}</h3>
                <p className="mt-2 text-pretty leading-relaxed text-muted">{principle.body}</p>
              </Reveal>
            ))}
          </ul>
        </Wrap>
      </section>

      <section aria-labelledby="about-why-title" className="border-t border-line py-20 sm:py-28">
        <Wrap>
          <SectionIntro
            index="04"
            label="Why choose us"
            title={<span id="about-why-title">Our commitment to excellence.</span>}
          />
          <div className="mt-14">
            <WhyChooseUs />
          </div>
        </Wrap>
      </section>

      <section aria-labelledby="about-stack-title" className="border-t border-line py-20 sm:py-28">
        <Wrap>
          <SectionIntro
            index="05"
            label="Technology"
            title={<span id="about-stack-title">What we build with.</span>}
            description="Counted from real, delivered projects, plus what this site runs on."
          />
          <div className="mt-14">
            <StackGrid verified={verified} toolkit={toolkit} />
          </div>
        </Wrap>
      </section>

      {processSteps.length > 0 && (
        <section aria-labelledby="about-process-title" className="border-t border-line py-20 sm:py-28">
          <Wrap>
            <SectionIntro index="06" label="Process" title={<span id="about-process-title">What working with us looks like.</span>} />
            <div className="mt-14">
              <ProcessTimeline steps={processSteps} />
            </div>
          </Wrap>
        </section>
      )}

      {faqs.length > 0 && (
        <section aria-labelledby="faq-title" className="border-t border-line py-20 sm:py-28">
          <Wrap className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="label-mono flex items-center gap-3">
                <span className="text-accent-bright">07</span>
                <span aria-hidden className="h-px w-6 bg-line-strong" />
                FAQ
              </p>
              <h2 id="faq-title" className="display mt-6 text-4xl sm:text-5xl">
                Questions, answered.
              </h2>
              {reviewsVisible && (
                <LinkButton href="/reviews" variant="secondary" className="mt-8">
                  Read client reviews
                </LinkButton>
              )}
            </div>
            <div className="lg:col-span-8">
              <FaqSection faqs={faqs} />
            </div>
          </Wrap>
        </section>
      )}

      <FinalCta contactEmail={settings?.contactEmail ?? DEFAULT_CONTACT_EMAIL} />
    </>
  );
}
