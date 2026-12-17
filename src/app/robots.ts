import type { MetadataRoute } from "next";
import { BUSINESS_INFO } from "@/config/business";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = BUSINESS_INFO.siteUrl.replace(/\/$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
