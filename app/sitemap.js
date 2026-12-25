// app/sitemap.js
import { POSTS } from "../lib/insights";

export default function sitemap() {
  const base = "https://www.kotharivakil.in";
  const routes = [
    "/",
    "/civil-litigation",
    "/criminal-bail",
    "/rera-real-estate",
    "/trusts-societies",
    "/family-law",
    "/drafting-advisory",
    "/mediation",
    "/mediation/commercial-business",
    "/mediation/property-real-estate",
    "/mediation/online",
    "/mediation/cross-border",
    "/employment-health-check",
    "/about",
    "/baramati-lawyer",
    "/pune-lawyer",
    "/insights",
    "/internships",
    "/privacy",
    "/professional-notice",

  ];
  return [
    ...routes.map((path) => ({ url: base + path })),
    ...POSTS.map((post) => ({
      url: base + "/insights/" + post.slug,
      lastModified: post.updated || post.date,
    })),
  ];
}
