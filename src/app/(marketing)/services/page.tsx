import type { Metadata } from "next";
import { Wrap } from "@/components/site/wrap";
import { SectionIntro } from "@/components/site/section-intro";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { FinalCta } from "@/components/home/final-cta";
import { WhatWeDo } from "@/components/home/what-we-do";
import { DEFAULT_CONTACT_EMAIL, getSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website development, web apps, app development, graphic design, motion graphics videos and 3D animated videos from Elite Tech Solutions.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const settings = await getSettings();

  return (
    <>
      <section className="relative isolate overflow-hidden pb-20 pt-16 sm:pt-24">
        <div aria-hidden className="blueprint-grid absolute inset-x-0 top-0 -z-10 h-[36rem] opacity-60" />
        <Wrap>
          <WhatWeDo headingLevel={1} />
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

      <FinalCta contactEmail={settings?.contactEmail ?? DEFAULT_CONTACT_EMAIL} />
    </>
  );
}
