export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
  /\/$/,
  ""
);

/// Company identity. The admin "Site content" settings can override the
/// name, tagline and description at runtime; these are the fallbacks and the
/// values used where the database isn't read (icons, OG image, 404).
export const SITE_NAME = "Elite Tech Solutions";
export const SITE_SHORT_NAME = "ETS";
export const SITE_TAGLINE = "Innovation • Engineering • Excellence";
export const SITE_DESCRIPTION =
  "Elite Tech Solutions (ETS) is a technology company engineering websites, web and mobile applications, AI-powered automation and custom software for businesses, organisations, startups and individuals.";

export const FOUNDER = {
  name: "Ugochukwu Chukwu Christian",
  role: "Founder & Lead Developer",
} as const;

/// Public social profiles (the founder's, until company accounts exist).
export const SOCIAL_LINKS = [
  { key: "tiktok", label: "TikTok", handle: "@ugoskii_51", href: "https://www.tiktok.com/@ugoskii_51" },
  { key: "snapchat", label: "Snapchat", handle: "@ugoskii_51", href: "https://www.snapchat.com/add/ugoskii_51" },
] as const;
