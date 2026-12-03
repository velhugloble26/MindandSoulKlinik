import type { MetadataRoute } from "next";

const SITE_URL = "https://www.mindandsoulklinic.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/admin",
        "/admin/",
        "/my-bookings",
        "/my-bookings/",
        "/login",
        "/signup",
        "/forgot-password",
        "/reset-password",
      ],
    },
    sitemap: `${SITE_URL}/sitemap_index.xml`,
  };
}
