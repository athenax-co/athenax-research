import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      // Only /, /launch/*, /archive/*, /roadmap, /nouns/* and /og/* (social preview images) are crawlable — everything else (admin, dashboard, profile, unreleased pages) is blocked by default.
      allow: ["/$", "/launch/", "/archive/", "/roadmap", "/nouns/", "/og/"],
      disallow: "/",
    },
    sitemap: "https://athenax.co/sitemap.xml",
  };
}
