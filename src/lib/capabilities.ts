/// The services Elite Tech Solutions offers, in display order. Shown in the
/// "What We Do" section (Home and /services) and offered in the enquiry
/// forms. Keep the wording short and plain: no technical terms or prices.
export const SERVICES = [
  {
    key: "website-development",
    title: "Website Development",
    description: "We build websites for businesses, online stores and personal brands.",
  },
  {
    key: "web-apps",
    title: "Web Apps",
    description: "We build online tools your customers can use in their browser, such as booking systems and dashboards.",
  },
  {
    key: "app-development",
    title: "App Development",
    description: "We turn your idea into an app that is easy to use.",
  },
  {
    key: "graphic-design",
    title: "Graphic Design",
    description: "We design flyers, social media posts and other graphics for your brand.",
  },
  {
    key: "motion-graphics",
    title: "Motion Graphics Videos",
    description: "We make animated videos that promote your business and grab attention.",
  },
  {
    key: "3d-animation",
    title: "3D Animated Videos",
    description: "We bring your product or brand to life in 3D.",
  },
] as const;

export type ServiceKey = (typeof SERVICES)[number]["key"];

/// "Why choose us", used on Home and Services.
export const WHY_CHOOSE_US = [
  {
    key: "innovation",
    title: "Innovative thinking",
    text: "We look for the simplest technology that solves the real problem, including AI and automation where they genuinely help.",
  },
  {
    key: "quality",
    title: "Quality engineering",
    text: "Clean, documented, tested code on a structured foundation that any engineer can maintain and extend.",
  },
  {
    key: "modern",
    title: "Modern technology",
    text: "Production-proven tools such as Next.js, React, TypeScript and PostgreSQL, deployed on reliable cloud infrastructure.",
  },
  {
    key: "business",
    title: "Business-focused solutions",
    text: "Every decision is measured against your goals: more enquiries, smoother operations, better customer experience.",
  },
  {
    key: "performance",
    title: "Performance and reliability",
    text: "Fast on every device, secure by default and monitored after launch, so your platform is there when customers need it.",
  },
  {
    key: "support",
    title: "Ongoing technical support",
    text: "Launch is the start of the relationship. We stay on hand for updates, fixes, improvements and growth.",
  },
] as const;
