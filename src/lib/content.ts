import { cache } from "react";
import { prisma } from "@/lib/db";
import type { ShowcaseProject } from "@/lib/projects";
import type { Testimonial } from "@/components/home/testimonials";

export const DEFAULT_CONTACT_EMAIL = "elitetechsolutions607@gmail.com";
export const DEFAULT_WHATSAPP_NUMBER = "2349065606430";
/// Fallbacks for the admin-editable copy (Site content). Keep in step with
/// scripts/rebrand-content.ts, which wrote these to the database.
export const DEFAULT_HERO_HEADLINE = "We engineer digital solutions that move businesses forward.";
export const DEFAULT_HERO_INTRO =
  "Elite Tech Solutions designs and builds websites, web and mobile applications, AI-powered automation and custom software for businesses, organisations and founders who want technology that works as hard as they do.";
export const DEFAULT_ABOUT_BIO =
  "Elite Tech Solutions (ETS) is a technology company that helps businesses, organisations, startups and individuals solve real problems with well-engineered software.\n\nWe don't simply build websites. We design and engineer the digital systems a business runs on: the website customers find, the platforms teams work in, the payments and data underneath, and the automation that saves hours every week.\n\nEvery engagement starts with understanding how your business works, and ends with technology you own, that performs, and that keeps improving with ongoing support.";
export const DEFAULT_FOOTER_BIO =
  "A technology company engineering websites, applications, AI-powered automation and custom software for businesses, organisations and founders.";
export const DEFAULT_AVAILABILITY = "Now taking on new projects";

/// Memoized per request: the layout, its metadata and the page all read
/// settings, and this keeps that to one query on the small connection pool.
export const getSettings = cache(async () => prisma.siteSettings.findUnique({ where: { id: "singleton" } }));

/// Approved reviews, each linked to its project when the reviewer's
/// position names one (e.g. "Founder, The Media Reborn").
export async function getTestimonials(projects: ShowcaseProject[]): Promise<Testimonial[]> {
  const reviews = await prisma.review.findMany({
    where: { status: "APPROVED" },
    orderBy: { createdAt: "desc" },
  });
  return reviews.map((review) => {
    const position = review.position?.toLowerCase() ?? "";
    const project = projects.find((p) => p.reviewMatch && position.includes(p.reviewMatch));
    return {
      id: review.id,
      clientName: review.clientName,
      position: review.position,
      rating: review.rating,
      message: review.message,
      project: project ? { name: project.name, slug: project.slug } : undefined,
    };
  });
}
