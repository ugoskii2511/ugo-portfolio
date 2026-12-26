import { AppWindow, Box, Clapperboard, Globe, Palette, Smartphone, type LucideIcon } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { clsx } from "clsx";
import { Reveal } from "@/components/reveal";
import { BookButton } from "@/components/site/book-button";
import { SERVICES, type ServiceKey } from "@/lib/capabilities";

export const WHAT_WE_DO_WHATSAPP_URL = "https://wa.me/2349065606430";

const ICONS: Record<ServiceKey, LucideIcon> = {
  "website-development": Globe,
  "web-apps": AppWindow,
  "app-development": Smartphone,
  "graphic-design": Palette,
  "motion-graphics": Clapperboard,
  "3d-animation": Box,
};

/// "What We Do": the six services as cards (1 / 2 / 3 per row), each with a
/// "Book this service" button (booking form, then WhatsApp), and a general
/// WhatsApp button. Brand colours: royal blue #1746D2, ice blue #DCE8FF,
/// deep navy #101C3A and white.
export function WhatWeDo({
  headingLevel = 2,
  headingId = "what-we-do-title",
  index,
}: {
  headingLevel?: 1 | 2;
  headingId?: string;
  index?: string;
}) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  return (
    <>
      <Reveal className="max-w-3xl">
        {index && <p className="label-mono mb-5 text-[#DCE8FF]/70">{index}</p>}
        <Heading id={headingId} className="display text-balance text-[2.5rem] text-white sm:text-5xl lg:text-6xl">
          What We Do
        </Heading>
        <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-[#DCE8FF]/80 sm:text-lg">
          Everything your business needs to look good and work well online.
        </p>
      </Reveal>

      <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-16 lg:grid-cols-3">
        {SERVICES.map((service, i) => {
          const Icon = ICONS[service.key];
          return (
            <Reveal
              as="li"
              key={service.key}
              id={service.key}
              delay={(i % 3) * 70}
              className="scroll-mt-24"
            >
              <div
                className={clsx(
                  "flex h-full flex-col rounded-[1.25rem] border border-[#1746D2]/30 bg-[#101C3A] p-6 sm:p-7",
                  "transition-colors duration-300 hover:border-[#1746D2]/70"
                )}
              >
                <span
                  aria-hidden
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1746D2] text-white shadow-[0_8px_24px_-10px_rgba(23,70,210,0.9)]"
                >
                  <Icon className="h-6 w-6" strokeWidth={1.75} />
                </span>
                <h3 className="mt-6 text-xl font-semibold tracking-tight text-white">{service.title}</h3>
                <p className="mt-2 text-pretty text-[0.95rem] leading-relaxed text-[#DCE8FF]/80">{service.description}</p>
                <div className="mt-auto pt-6">
                  <BookButton
                    service={service.title}
                    variant="secondary"
                    size="sm"
                    arrow="right"
                    className="!border-[#1746D2]/70 !text-white hover:!border-[#1746D2] hover:!bg-[#1746D2]"
                  >
                    Book this service
                    <span className="sr-only">: {service.title}</span>
                  </BookButton>
                </div>
              </div>
            </Reveal>
          );
        })}
      </ul>

      <div className="mt-10 flex justify-center sm:justify-start">
        <a
          href={WHAT_WE_DO_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-[#1746D2] px-7 py-3 text-[0.95rem] font-medium tracking-tight text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_10px_28px_-10px_rgba(23,70,210,0.9)] transition-[filter,transform] duration-300 hover:brightness-110 active:scale-[0.98]"
        >
          <FaWhatsapp aria-hidden className="h-5 w-5" />
          Chat with us on WhatsApp
        </a>
      </div>
    </>
  );
}
