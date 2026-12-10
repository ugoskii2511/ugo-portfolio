import Link from "next/link";
import { FaSnapchat, FaTiktok, FaWhatsapp } from "react-icons/fa6";
import { Mail } from "lucide-react";
import { Brand } from "@/components/navbar";
import { Wrap } from "@/components/site/wrap";
import { FOUNDER, SITE_NAME, SITE_SHORT_NAME, SITE_TAGLINE, SOCIAL_LINKS } from "@/lib/site";
import { buildWhatsAppChatUrl, formatWhatsAppDisplay } from "@/lib/whatsapp";

const COMPANY_LINKS = [
  { href: "/about", label: "About us" },
  { href: "/work", label: "Projects" },
  { href: "/reviews", label: "Client reviews" },
  { href: "/announcements", label: "Announcements" },
  { href: "/contact", label: "Contact" },
];

const SERVICE_LINKS = [
  { href: "/services", label: "All services" },
  { href: "/solutions", label: "Business solutions" },
  { href: "/promo", label: "Website offer" },
  { href: "/audit", label: "Free website audit" },
  { href: "/review", label: "Leave a review" },
];

const SOCIAL_ICONS = { tiktok: FaTiktok, snapchat: FaSnapchat } as const;

export function Footer({
  contactEmail,
  whatsappNumber,
  footerBio,
  reviewsVisible,
  promoActive,
}: {
  contactEmail: string;
  whatsappNumber: string;
  footerBio: string;
  reviewsVisible: boolean;
  promoActive: boolean;
}) {
  const company = reviewsVisible ? COMPANY_LINKS : COMPANY_LINKS.filter((link) => link.href !== "/reviews");
  const services = promoActive ? SERVICE_LINKS : SERVICE_LINKS.filter((link) => link.href !== "/promo");
  const whatsappUrl = buildWhatsAppChatUrl(`Hello ${SITE_NAME}, I'd like to talk about a project.`, whatsappNumber);

  return (
    <footer className="relative border-t border-line bg-raised/40">
      <Wrap className="grid gap-12 py-16 md:grid-cols-12 md:gap-8 lg:py-20">
        <div className="md:col-span-12 lg:col-span-4">
          <Brand />
          <p className="mt-5 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-accent-bright">{SITE_TAGLINE}</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{footerBio}</p>
          <div className="mt-6 flex items-center gap-2">
            {[
              { href: whatsappUrl, label: "WhatsApp", icon: FaWhatsapp },
              ...SOCIAL_LINKS.map((link) => ({ href: link.href, label: link.label, icon: SOCIAL_ICONS[link.key] })),
            ].map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} (opens in a new tab)`}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent/50 hover:text-fg"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 md:col-span-7 lg:col-span-5">
          {[
            { title: "Company", links: company },
            { title: "Services", links: services },
          ].map((group) => (
            <div key={group.title}>
              <p className="label-mono">{group.title}</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-muted transition-colors hover:text-fg">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="md:col-span-5 lg:col-span-3">
          <p className="label-mono">Contact</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a
                href={`mailto:${contactEmail}`}
                className="inline-flex items-center gap-2 break-all text-muted transition-colors hover:text-fg"
              >
                <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden />
                {contactEmail}
              </a>
            </li>
            <li>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-muted transition-colors hover:text-fg"
              >
                <FaWhatsapp className="h-3.5 w-3.5 shrink-0" aria-hidden />
                {formatWhatsAppDisplay(whatsappNumber)}
              </a>
            </li>
          </ul>
          <Link
            href="/contact"
            className="mt-6 inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-medium text-white transition-colors hover:bg-[#3d68f5]"
          >
            Start a project
          </Link>
        </div>
      </Wrap>

      <Wrap className="flex flex-col gap-3 border-t border-line py-6 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {SITE_NAME} ({SITE_SHORT_NAME}). Founded by {FOUNDER.name}.
        </p>
        <p className="font-mono uppercase tracking-[0.14em]">Abuja, Nigeria · Serving clients worldwide</p>
      </Wrap>
    </footer>
  );
}
