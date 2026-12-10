"use client";

import { ArrowUpRight, Mail, PenLine } from "lucide-react";
import { FaSnapchat, FaTiktok, FaWhatsapp } from "react-icons/fa6";
import type { ReactNode } from "react";
import { Wrap } from "@/components/site/wrap";
import { ServicesGuarantees } from "@/components/services-guarantees";
import { ContactForm } from "@/components/contact-form";
import { useBookingModal } from "@/components/booking-modal";
import { SITE_NAME, SOCIAL_LINKS } from "@/lib/site";
import { buildWhatsAppChatUrl, formatWhatsAppDisplay } from "@/lib/whatsapp";

const NEXT_STEPS = [
  ["You share the idea", "A few lines is enough: what you want to build or improve, and roughly when."],
  ["We reply, usually the same day", "With questions, a first take on the approach, and whether we're the right fit."],
  ["Scope and a fixed quote", "Clear deliverables, timeline and price, agreed before any work begins."],
  ["We build and support", "Regular progress updates from kickoff to launch, and support after."],
];

const SOCIAL_ICONS = { tiktok: FaTiktok, snapchat: FaSnapchat } as const;

function ChannelRow({
  icon,
  title,
  detail,
  href,
  onClick,
}: {
  icon: ReactNode;
  title: string;
  detail: string;
  href?: string;
  onClick?: () => void;
}) {
  const inner = (
    <>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line-strong text-fg transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-lg font-semibold tracking-tight">{title}</span>
        <span className="mt-0.5 block break-all text-sm text-muted">{detail}</span>
      </span>
      <ArrowUpRight
        aria-hidden
        className="h-5 w-5 shrink-0 text-faint transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
      />
    </>
  );
  const className = "group flex w-full items-center gap-4 border-b border-line py-5 text-left";
  return href ? (
    <a href={href} className={className} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {inner}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={className}>
      {inner}
    </button>
  );
}

export function ContactContent({
  contactEmail,
  whatsappNumber,
}: {
  contactEmail: string;
  whatsappNumber: string;
}) {
  const { openBooking } = useBookingModal();

  const whatsappUrl = buildWhatsAppChatUrl(`Hello ${SITE_NAME}, I'd like to talk about a project.`, whatsappNumber);

  return (
    <section className="relative isolate overflow-hidden pb-24 pt-16 sm:pb-32 sm:pt-24">
      <div aria-hidden className="blueprint-grid absolute inset-x-0 top-0 -z-10 h-[40rem]" />
      <div aria-hidden className="accent-glow absolute -right-40 -top-20 -z-10 h-[36rem] w-[36rem] opacity-70" />
      <Wrap>
        <p className="label-mono reveal-up flex items-center gap-3">
          <span className="live-dot" aria-hidden />
          Contact us
        </p>
        <h1 className="display reveal-up mt-6 max-w-4xl text-balance text-[3rem] sm:text-7xl lg:text-8xl" style={{ animationDelay: "80ms" }}>
          Let&apos;s build <span className="text-accent-bright">what&apos;s next.</span>
        </h1>
        <p
          className="reveal-up mt-7 max-w-xl text-pretty text-lg leading-relaxed text-muted"
          style={{ animationDelay: "160ms" }}
        >
          Tell us about your project. Send the form below, or reach us directly on WhatsApp or by email. We usually
          reply the same day.
        </p>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="reveal-up lg:col-span-7" style={{ animationDelay: "240ms" }}>
            <div className="edge relative rounded-[1.4rem] p-6 sm:p-8">
              <h2 className="text-2xl font-semibold tracking-tight">Project enquiry</h2>
              <p className="mt-2 text-sm text-muted">
                A few details now means a faster, more useful first reply.
              </p>
              <div className="mt-7">
                <ContactForm />
              </div>
            </div>
          </div>

          <div className="reveal-up flex flex-col gap-10 lg:col-span-5" style={{ animationDelay: "320ms" }}>
            <div>
              <h2 className="label-mono">Reach us directly</h2>
              <div className="mt-3 border-t border-line">
                <ChannelRow
                  icon={<FaWhatsapp className="h-5 w-5" aria-hidden />}
                  title="WhatsApp"
                  detail={formatWhatsAppDisplay(whatsappNumber)}
                  href={whatsappUrl}
                />
                <ChannelRow icon={<Mail className="h-5 w-5" aria-hidden />} title="Email" detail={contactEmail} href={`mailto:${contactEmail}`} />
                <ChannelRow
                  icon={<PenLine className="h-5 w-5" aria-hidden />}
                  title="Quick project form"
                  detail="Opens in a pop-up, from any page"
                  onClick={() => openBooking("General Inquiry")}
                />
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {SOCIAL_LINKS.map((link) => {
                  const Icon = SOCIAL_ICONS[link.key];
                  return (
                    <a
                      key={link.key}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm text-muted transition-colors hover:border-line-strong hover:text-fg"
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden />
                      {link.label} {link.handle}
                    </a>
                  );
                })}
              </div>
            </div>

            <aside aria-labelledby="next-steps-title" className="edge relative rounded-[1.4rem] p-6 sm:p-8">
              <h2 id="next-steps-title" className="label-mono">
                What happens next
              </h2>
              <ol className="mt-6 space-y-6">
                {NEXT_STEPS.map(([title, body], index) => (
                  <li key={title} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3">
                    <span className="font-mono text-xs leading-6 text-accent-bright">0{index + 1}</span>
                    <div>
                      <p className="font-medium tracking-tight">{title}</p>
                      <p className="mt-1 text-pretty text-sm leading-relaxed text-muted">{body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </div>

        <div className="mt-20">
          <ServicesGuarantees />
        </div>
      </Wrap>
    </section>
  );
}
