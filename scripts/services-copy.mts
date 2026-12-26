/// One-off (2026-12): updates the admin-editable hero intro, site
/// description and footer bio in the database to match the six services. Only changes a
/// field that still holds the previous wording, so admin edits are kept.
///
///   NODE_OPTIONS=--dns-result-order=ipv6first npx tsx --env-file=.env scripts/services-copy.mts           (dry run)
///   NODE_OPTIONS=--dns-result-order=ipv6first npx tsx --env-file=.env scripts/services-copy.mts --apply   (write)
///
/// --apply first saves the old values to ../ugo-website-backups/.
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { prisma } from "@/lib/db";
import { DEFAULT_FOOTER_BIO, DEFAULT_HERO_INTRO } from "@/lib/content";
import { SITE_DESCRIPTION } from "@/lib/site";

const apply = process.argv.includes("--apply");

const FIELDS = {
  heroIntro: {
    from: "Elite Tech Solutions designs and builds websites, web and mobile applications, AI-powered automation and custom software for businesses, organisations and founders who want technology that works as hard as they do.",
    to: DEFAULT_HERO_INTRO,
  },
  siteDescription: {
    from: "Elite Tech Solutions (ETS) is a technology company engineering websites, web and mobile applications, AI-powered automation and custom software for businesses, organisations, startups and individuals.",
    to: SITE_DESCRIPTION,
  },
  footerBio: {
    from: "A technology company engineering websites, applications, AI-powered automation and custom software for businesses, organisations and founders.",
    to: DEFAULT_FOOTER_BIO,
  },
} as const;

const settings = await prisma.siteSettings.findUnique({ where: { id: "singleton" } });
if (!settings) throw new Error("No SiteSettings row");

const update: Record<string, string> = {};
const backup: Record<string, string | null> = {};
for (const [field, { from, to }] of Object.entries(FIELDS)) {
  const current = (settings as unknown as Record<string, string | null>)[field];
  backup[field] = current;
  if (current === to) console.log(`= ${field}: already up to date`);
  else if (current === from || current === null) {
    update[field] = to;
    console.log(`~ ${field}\n    old: ${current}\n    new: ${to}`);
  } else console.log(`! ${field}: edited in the admin since, left alone: ${current}`);
}

if (!apply) console.log("\nDry run. Re-run with --apply to write.");
else if (Object.keys(update).length === 0) console.log("\nNothing to change.");
else {
  const dir = path.resolve(process.cwd(), "..", "ugo-website-backups");
  mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `services-copy-backup-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
  writeFileSync(file, JSON.stringify(backup, null, 2));
  console.log(`\nBackup written: ${file}`);
  await prisma.siteSettings.update({ where: { id: "singleton" }, data: update });
  console.log("Applied.");
}
await prisma.$disconnect();
