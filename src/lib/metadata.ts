import type { Metadata } from "next";
import { site } from "@/config/site";
export function pageMetadata(title: string, description: string, path: string): Metadata {
  const canonical = `${site.url}${path}`;
  return { title, description, alternates: { canonical }, robots: { index: true, follow: true }, openGraph: { type: "website", url: canonical, siteName: site.name, title, description, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Himanshu Mishra — Software Developer" }] }, twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] } };
}
