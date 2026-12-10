/// One-off: moves the admin-editable copy in the database from the personal
/// portfolio voice to Elite Tech Solutions. Run at launch, after the rebrand
/// code is deployed:
///
///   NODE_OPTIONS=--dns-result-order=ipv6first npx tsx --env-file=.env scripts/rebrand-content.mts           (dry run)
///   NODE_OPTIONS=--dns-result-order=ipv6first npx tsx --env-file=.env scripts/rebrand-content.mts --apply   (write)
///
/// Only rows that still hold the old wording are changed, so anything edited
/// in the admin since is left alone. --apply first saves the old values to
/// ../ugo-website-backups/. The same copy is the code fallback in
/// src/lib/content.ts.
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { prisma } from "@/lib/db";
import {
  DEFAULT_ABOUT_BIO,
  DEFAULT_AVAILABILITY,
  DEFAULT_FOOTER_BIO,
  DEFAULT_HERO_HEADLINE,
  DEFAULT_HERO_INTRO,
} from "@/lib/content";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from "@/lib/site";

const apply = process.argv.includes("--apply");

const SETTINGS: Record<string, { from: string; to: string }> = {
  siteName: { from: "Ugochukwu Chukwu Christian", to: SITE_NAME },
  siteTagline: { from: "Software Engineer & Product Builder", to: SITE_TAGLINE },
  siteDescription: {
    from: "Independent software engineer building websites, web applications, SaaS platforms and custom digital products, from concept to production.",
    to: SITE_DESCRIPTION,
  },
  heroHeadline: { from: "I build digital products people actually use.", to: DEFAULT_HERO_HEADLINE },
  heroIntro: {
    from: "I design and engineer websites, web applications and SaaS platforms, taking ideas from a first conversation to a product running in production.",
    to: DEFAULT_HERO_INTRO,
  },
  aboutBio: { from: "I'm Ugochukwu, an independent software engineer.", to: DEFAULT_ABOUT_BIO }, // prefix match
  footerBio: {
    from: "Independent software engineer building websites, web applications and SaaS products, from first idea to production.",
    to: DEFAULT_FOOTER_BIO,
  },
  availabilityStatus: { from: "Open for New Projects Worldwide", to: DEFAULT_AVAILABILITY },
};

const FAQS: Record<string, { from: string; to: string }> = {
  "seed-faq-3": {
    from: "and I offer ongoing maintenance arrangements",
    to: "and we offer ongoing maintenance arrangements",
  },
  "seed-faq-5": {
    from: "I can work with whatever you already have.",
    to: "we can work with whatever you already have.",
  },
};

const ANNOUNCEMENT = {
  from: "Currently available for new freelance projects!",
  to: "Elite Tech Solutions is now taking on new projects.",
};

const settings = await prisma.siteSettings.findUnique({ where: { id: "singleton" } });
if (!settings) throw new Error("No SiteSettings row");

const settingsUpdate: Record<string, string> = {};
for (const [field, { from, to }] of Object.entries(SETTINGS)) {
  const current = (settings as unknown as Record<string, string | null>)[field] ?? "";
  const matches = field === "aboutBio" ? current.startsWith(from) : current === from;
  if (current === to) console.log(`= ${field}: already rebranded`);
  else if (matches) {
    settingsUpdate[field] = to;
    console.log(`~ ${field}:\n    old: ${current.slice(0, 110)}\n    new: ${to.slice(0, 110)}`);
  } else console.log(`! ${field}: edited since, left alone: ${current.slice(0, 90)}`);
}

const faqRows = await prisma.faqItem.findMany({ where: { id: { in: Object.keys(FAQS) } } });
const faqUpdates = faqRows.flatMap((row) => {
  const { from, to } = FAQS[row.id];
  if (!row.answer.includes(from)) {
    console.log(`! faq ${row.id}: no first-person phrase found, left alone`);
    return [];
  }
  console.log(`~ faq ${row.id}: "${from}" → "${to}"`);
  return [{ id: row.id, old: row.answer, answer: row.answer.replace(from, to) }];
});

const announcements = await prisma.announcement.findMany({ where: { message: ANNOUNCEMENT.from } });
for (const row of announcements) console.log(`~ announcement ${row.id}: "${ANNOUNCEMENT.from}" → "${ANNOUNCEMENT.to}"`);

if (!apply) {
  console.log("\nDry run. Re-run with --apply to write these changes.");
  await prisma.$disconnect();
  process.exit(0);
}

const backupDir = path.resolve(process.cwd(), "..", "ugo-website-backups");
mkdirSync(backupDir, { recursive: true });
const backupFile = path.join(backupDir, `rebrand-content-backup-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
writeFileSync(
  backupFile,
  JSON.stringify(
    {
      settings: Object.fromEntries(Object.keys(settingsUpdate).map((key) => [key, (settings as unknown as Record<string, unknown>)[key]])),
      faqs: faqUpdates.map(({ id, old }) => ({ id, answer: old })),
      announcements: announcements.map(({ id, message }) => ({ id, message })),
    },
    null,
    2
  )
);
console.log(`\nBackup written: ${backupFile}`);

await prisma.$transaction([
  ...(Object.keys(settingsUpdate).length > 0
    ? [prisma.siteSettings.update({ where: { id: "singleton" }, data: settingsUpdate })]
    : []),
  ...faqUpdates.map(({ id, answer }) => prisma.faqItem.update({ where: { id }, data: { answer } })),
  ...announcements.map(({ id }) => prisma.announcement.update({ where: { id }, data: { message: ANNOUNCEMENT.to } })),
]);
console.log("Applied.");
await prisma.$disconnect();
