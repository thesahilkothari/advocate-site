import { POSTS } from "../../../lib/insights";
import { SITE_URL } from "../../../lib/site";
import { FIRM } from "../../../lib/branding";

const escapeXml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[char]);

export function GET() {
  const items = [...POSTS].sort((a,b) => b.date.localeCompare(a.date)).map(post => {
    const url = SITE_URL + "/insights/" + post.slug;
    return "<item><title>" + escapeXml(post.title) + "</title><link>" + escapeXml(url) + "</link><guid>" + escapeXml(url) + "</guid><description>" + escapeXml(post.description) + "</description><pubDate>" + new Date(post.date).toUTCString() + "</pubDate></item>";
  }).join("");
  return new Response('<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>' + escapeXml(FIRM.name + " | Legal Insights") + '</title><link>' + SITE_URL + '/insights</link><description>Source-linked legal information and analysis.</description><language>en-IN</language><atom:link href="' + SITE_URL + '/insights/feed.xml" rel="self" type="application/rss+xml"/>' + items + '</channel></rss>', {headers: {"Content-Type":"application/rss+xml; charset=utf-8","Cache-Control":"public, max-age=300"}});
}
