import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Project screenshots uploaded through /api/upload live in Supabase Storage.
    remotePatterns: [
      new URL("https://rajwqeoljkqxuaauifen.supabase.co/storage/v1/object/public/**"),
    ],
    formats: ["image/avif", "image/webp"],
    // Local preview only: some networks resolve Supabase to NAT64 (64:ff9b::)
    // addresses, which the optimizer treats as private and refuses. Never set
    // LOCAL_PREVIEW in production.
    dangerouslyAllowLocalIP: process.env.LOCAL_PREVIEW === "1",
  },
  async redirects() {
    const canonical = "https://elitetechsolutions.com.ng";
    return [
      // The old personal domain and www both move to the company domain,
      // keeping the path and query, so existing links and search results
      // still land. /api stays served on every host: webhooks (Resend) and
      // other callers don't follow redirects.
      ...["ugobuildsweb.name.ng", "www.ugobuildsweb.name.ng", "www.elitetechsolutions.com.ng"].map((host) => ({
        source: "/:path((?!api/).*)",
        has: [{ type: "host" as const, value: host }],
        destination: `${canonical}/:path`,
        permanent: true,
      })),
      // The portfolio index moved to /work in the 2026 redesign.
      { source: "/portfolio", destination: "/work", permanent: true },
    ];
  },
  // The receipt PDF route embeds these fonts (₦ glyph) and the default logo.
  outputFileTracingIncludes: {
    "/api/admin/receipts/**": ["./src/assets/fonts/*.ttf", "./public/logo.jpg"],
  },
  experimental: {
    // Lets src/app/global-not-found.tsx handle URLs that don't match either
    // root layout ((marketing) or (dashboard)) — needed because this app has
    // no single top-level layout to compose a global 404 from.
    globalNotFound: true,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
