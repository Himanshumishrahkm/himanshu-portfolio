import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/config/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { personSchema, websiteSchema } from "@/lib/structured-data";
export const metadata: Metadata = { metadataBase: new URL(site.url), title: { default: "Himanshu Mishra | Software Developer", template: "%s | Himanshu Mishra" }, description: site.description, applicationName: "Himanshu Mishra Portfolio", alternates: { canonical: "/" }, robots: { index: true, follow: true }, openGraph: { type: "website", siteName: site.name, title: "Himanshu Mishra | Software Developer", description: site.description, url: site.url, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Himanshu Mishra — Software Developer" }] }, twitter: { card: "summary_large_image", title: "Himanshu Mishra | Software Developer", description: site.description, images: ["/opengraph-image"] }, icons: { icon: "/icon.svg" } };
export const viewport: Viewport = { themeColor: "#0d0f10", colorScheme: "dark" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" suppressHydrationWarning><body><a className="skip-link" href="#main-content">Skip to content</a><script dangerouslySetInnerHTML={{ __html: "try { var theme = localStorage.getItem('portfolio-theme'); if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme; } catch {}" }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([personSchema(), websiteSchema()]).replace(/</g, "\\u003c") }} /><Navbar /><main id="main-content">{children}</main><Footer /></body></html>; }
