import type { MetadataRoute } from "next";
import { BUSINESS_INFO } from "@/config/business";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = BUSINESS_INFO.siteUrl.replace(/\/$/, "");
  const routes = [
    "",
    "/about-us",
    "/services",
    "/contact-us",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/services" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
