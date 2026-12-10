/// What Elite Tech Solutions offers. Positioning copy, so it lives in code;
/// the detailed, bookable service catalogue stays admin-managed in the DB.
/// `examples` are project slugs (see src/lib/projects.ts) of shipped work
/// that shows the service; any that don't resolve to a live project are
/// skipped. Leave it empty rather than list work that doesn't exist.
/// `solution` links to a packaged offering on /solutions where one exists.
export type Capability = {
  key: string;
  title: string;
  summary: string;
  includes: string[];
  examples: string[];
  solution?: string;
};

export const CAPABILITIES: Capability[] = [
  {
    key: "web",
    title: "Web Development",
    summary:
      "Fast, secure company websites and landing pages that present your business properly and turn visitors into enquiries.",
    includes: ["Corporate & brand websites", "Landing pages", "Content management", "Technical SEO", "Speed & accessibility"],
    examples: ["prudential-international-school", "plot-one", "the-media-reborn"],
  },
  {
    key: "custom-software",
    title: "Custom Software Development",
    summary:
      "Web applications, dashboards and platforms built around how your organisation actually works, from portals to multi-user SaaS.",
    includes: ["Web applications & portals", "Dashboards & admin panels", "SaaS platforms", "APIs & integrations", "Payments & wallets"],
    examples: ["swiftvtu", "seed"],
    solution: "business-automation",
  },
  {
    key: "mobile",
    title: "Mobile App Development",
    summary:
      "iOS and Android apps backed by the same secure APIs as your web platform, from first release to app store updates.",
    includes: ["iOS & Android apps", "Mobile backends & APIs", "Push notifications", "App Store & Play Store release"],
    examples: [],
  },
  {
    key: "ai",
    title: "AI Solutions & Automation",
    summary:
      "AI assistants and automated workflows that answer customers, cut repetitive admin and keep your team focused on the work that matters.",
    includes: ["AI business assistants", "Customer-enquiry automation", "Workflow automation", "Reports & notifications", "Systems integration"],
    examples: [],
    solution: "ai-business-assistant",
  },
  {
    key: "ui-ux",
    title: "UI/UX Design",
    summary:
      "Interfaces designed around your users: clear journeys, considered layouts and a visual identity that carries across every screen.",
    includes: ["User journeys & wireframes", "Interface design", "Design systems", "Responsive layouts", "Usability reviews"],
    examples: ["nathan-in-4k", "elite-flyers"],
  },
  {
    key: "ecommerce",
    title: "E-commerce Solutions",
    summary:
      "Online stores with catalogues, carts, payments and order management, or WhatsApp ordering where that suits your customers better.",
    includes: ["Online stores", "Paystack & Stripe payments", "Inventory & orders", "WhatsApp ordering", "Digital product sales"],
    examples: ["pickbykay", "nzechukwus-books", "chimdys-collection"],
    solution: "ecommerce",
  },
  {
    key: "maintenance",
    title: "Website Maintenance & Support",
    summary:
      "Ongoing care after launch: updates, security patches, monitoring, fixes and improvements, so your platform keeps working as you grow.",
    includes: ["Updates & security patches", "Bug fixes", "Performance monitoring", "Content changes", "Hosting & domain support"],
    examples: [],
  },
];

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
