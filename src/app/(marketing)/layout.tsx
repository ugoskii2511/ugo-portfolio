import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { prisma } from "@/lib/db";
import { Providers } from "@/components/providers";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnnouncementBanner } from "@/components/announcement-banner";
import { PageViewTracker } from "@/components/page-view-tracker";
import { FOUNDER, SITE_DESCRIPTION, SITE_NAME, SITE_SHORT_NAME, SITE_TAGLINE, SITE_URL, SOCIAL_LINKS } from "@/lib/site";
import { PROMO } from "@/lib/promo";
import { getServiceCategories } from "@/lib/get-service-categories";
import { DEFAULT_CONTACT_EMAIL, DEFAULT_FOOTER_BIO, DEFAULT_WHATSAPP_NUMBER, getSettings } from "@/lib/content";

// Announcements, projects, and reviews are managed live from the admin
// dashboard, so every page needs to be rendered per-request rather than
// cached as static HTML at build time.
export const dynamic = "force-dynamic";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#050a17",
  colorScheme: "dark",
};

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const siteName = settings?.siteName ?? SITE_NAME;
  const siteTagline = settings?.siteTagline ?? SITE_TAGLINE;
  const siteDescription = settings?.siteDescription ?? SITE_DESCRIPTION;
  const title = `${siteName} (${SITE_SHORT_NAME}) — ${siteTagline}`;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: `%s — ${siteName}`,
    },
    description: siteDescription,
    applicationName: siteName,
    authors: [{ name: FOUNDER.name, url: `${SITE_URL}/about` }],
    creator: siteName,
    publisher: siteName,
    keywords: [
      "Elite Tech Solutions",
      "ETS",
      "technology company Nigeria",
      "software development company Abuja",
      "website design and development",
      "web application development",
      "mobile app development",
      "AI solutions and automation",
      "UI/UX design",
      "e-commerce development",
      "custom software development",
      "website maintenance",
    ],
    openGraph: {
      type: "website",
      locale: "en_US",
      url: SITE_URL,
      siteName,
      title,
      description: siteDescription,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: siteDescription,
    },
  };
}

function buildJsonLd(email: string, name: string, tagline: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name,
        alternateName: SITE_SHORT_NAME,
        slogan: tagline,
        description,
        url: SITE_URL,
        email,
        logo: `${SITE_URL}/ets-logo.png`,
        image: `${SITE_URL}/ets-logo.png`,
        address: { "@type": "PostalAddress", addressLocality: "Abuja", addressCountry: "NG" },
        areaServed: "Worldwide",
        knowsAbout: [
          "Website design and development",
          "Web applications",
          "Mobile applications",
          "AI solutions and automation",
          "UI/UX design",
          "E-commerce",
          "Custom software",
        ],
        founder: { "@id": `${SITE_URL}/#founder` },
        sameAs: SOCIAL_LINKS.map((link) => link.href),
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#founder`,
        name: FOUNDER.name,
        jobTitle: FOUNDER.role,
        worksFor: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

/// name/tagline/email here come from admin-editable site settings. Escaping
/// "<" stops a "</script>" sequence in any of those fields from closing this
/// tag early and letting the rest of its content run as live HTML/script.
function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

async function getLatestAnnouncement() {
  const now = new Date();
  const announcement = await prisma.announcement.findFirst({
    where: {
      isActive: true,
      startsAt: { lte: now },
      OR: [{ endsAt: null }, { endsAt: { gte: now } }],
    },
    orderBy: { createdAt: "desc" },
  });
  return announcement ? { id: announcement.id, message: announcement.message } : null;
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [announcement, settings, serviceCategories] = await Promise.all([
    getLatestAnnouncement(),
    getSettings(),
    getServiceCategories(),
  ]);
  const contactEmail = settings?.contactEmail ?? DEFAULT_CONTACT_EMAIL;
  const whatsappNumber = settings?.whatsappNumber ?? DEFAULT_WHATSAPP_NUMBER;
  const footerBio = settings?.footerBio ?? DEFAULT_FOOTER_BIO;
  const siteName = settings?.siteName ?? SITE_NAME;
  const siteTagline = settings?.siteTagline ?? SITE_TAGLINE;
  const siteDescription = settings?.siteDescription ?? SITE_DESCRIPTION;
  const reviewsVisible = settings?.reviewsSectionShown ?? true;

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
      style={{ colorScheme: "dark" }}
    >
      <body className="site flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLd(buildJsonLd(contactEmail, siteName, siteTagline, siteDescription)),
          }}
        />
        <Providers serviceCategories={serviceCategories} forcedTheme="dark">
          <a
            href="#main"
            className="sr-only z-[70] rounded-full bg-accent px-4 py-2 text-sm text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            Skip to content
          </a>
          <div aria-hidden className="rails hidden xl:block" />
          <PageViewTracker />
          <AnnouncementBanner announcement={announcement} />
          <Navbar contactEmail={contactEmail} />
          <main id="main" className="relative flex-1">
            {children}
          </main>
          <Footer
            contactEmail={contactEmail}
            whatsappNumber={whatsappNumber}
            footerBio={footerBio}
            reviewsVisible={reviewsVisible}
            promoActive={PROMO.active}
          />
        </Providers>
      </body>
    </html>
  );
}
