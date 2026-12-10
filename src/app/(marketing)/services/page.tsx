import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bot, Code2, Globe, LifeBuoy, Palette, ShoppingCart, Smartphone, type LucideIcon } from "lucide-react";
import { Wrap } from "@/components/site/wrap";
import { SectionIntro } from "@/components/site/section-intro";
import { Spot } from "@/components/site/spot";
import { Reveal } from "@/components/reveal";
import { BookButton } from "@/components/site/book-button";
import { ServicesGrid } from "@/components/services-grid";
import { ServicesGuarantees } from "@/components/services-guarantees";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { FinalCta } from "@/components/home/final-cta";
import { CAPABILITIES } from "@/lib/capabilities";
import { getServiceCategories } from "@/lib/get-service-categories";
import { DEFAULT_CONTACT_EMAIL, getSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web development, custom software, mobile apps, AI solutions and automation, UI/UX design, e-commerce and website maintenance from Elite Tech Solutions. Book any service directly.",
  alternates: { canonical: "/services" },
};

const ICONS: Record<string, LucideIcon> = {
  web: Globe,
  "custom-software": Code2,
  mobile: Smartphone,
  ai: Bot,
  "ui-ux": Palette,
  ecommerce: ShoppingCart,
  maintenance: LifeBuoy,
};

export default async function ServicesPage() {
  const [categories, settings] = await Promise.all([getServiceCategories(), getSettings()]);

  return (
    <>
      <section className="relative isolate overflow-hidden pb-20 pt-16 sm:pt-24">
        <div aria-hidden className="blueprint-grid absolute inset-x-0 top-0 -z-10 h-[36rem] opacity-60" />
        <Wrap>
          <SectionIntro
            headingLevel={1}
            label="Our services"
            title="Digital solutions, engineered end to end."
            description="From your company website to custom platforms, mobile apps and AI-powered automation. Tell us what you need, and we'll recommend the right approach and quote before any work starts."
          />

          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
            {CAPABILITIES.map((capability, index) => {
              const Icon = ICONS[capability.key] ?? Code2;
              return (
                <Reveal as="li" key={capability.key} delay={(index % 3) * 70} id={capability.key} className="scroll-mt-24">
                  <Spot className="edge flex h-full flex-col rounded-[1.25rem] p-6 sm:p-7">
                    <div className="flex items-center justify-between">
                      <span
                        aria-hidden
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/30 bg-accent-soft text-accent-bright"
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs text-faint">0{index + 1}</span>
                    </div>
                    <h2 className="mt-7 text-xl font-semibold tracking-tight">{capability.title}</h2>
                    <p className="mt-2 text-pretty text-sm leading-relaxed text-muted">{capability.summary}</p>
                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {capability.includes.map((item) => (
                        <li key={item} className="rounded-full border border-line px-2.5 py-1 text-[0.72rem] text-fg/80">
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-7">
                      <BookButton
                        service={capability.title}
                        variant="secondary"
                        arrow="right"
                        className="!min-h-10 !px-4 !py-2 !text-xs"
                      >
                        <span className="sr-only">Enquire about {capability.title}: </span>
                        Enquire
                      </BookButton>
                      {capability.solution && (
                        <Link
                          href={`/solutions/${capability.solution}`}
                          className="inline-flex items-center gap-1.5 text-xs text-accent-bright transition-colors hover:text-fg"
                        >
                          Packaged solution
                          <ArrowRight aria-hidden className="h-3.5 w-3.5" />
                        </Link>
                      )}
                    </div>
                  </Spot>
                </Reveal>
              );
            })}
          </ul>

          <div className="mt-6">
            <ServicesGuarantees />
          </div>
        </Wrap>
      </section>

      <section aria-labelledby="services-why-title" className="border-t border-line py-20 sm:py-28">
        <Wrap>
          <SectionIntro
            label="Why choose us"
            title={<span id="services-why-title">Engineering you can build a business on.</span>}
          />
          <div className="mt-14">
            <WhyChooseUs />
          </div>
        </Wrap>
      </section>

      {categories.length > 0 && (
        <section aria-labelledby="catalogue-title" className="border-t border-line py-20 sm:py-28">
          <Wrap>
            <div className="mb-10 flex items-end justify-between gap-6">
              <h2 id="catalogue-title" className="display text-3xl sm:text-4xl">
                Full service catalogue
              </h2>
              <p className="label-mono hidden sm:block">
                {categories.reduce((sum, category) => sum + category.services.length, 0)} services
              </p>
            </div>
            <ServicesGrid categories={categories} />
          </Wrap>
        </section>
      )}

      <FinalCta contactEmail={settings?.contactEmail ?? DEFAULT_CONTACT_EMAIL} />
    </>
  );
}
