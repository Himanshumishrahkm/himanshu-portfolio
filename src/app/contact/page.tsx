import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { SocialLinks } from "@/components/SocialLinks";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/structured-data";
export const metadata = pageMetadata("Contact", "Contact Himanshu Mishra about software development, projects, and professional opportunities.", "/contact/");
export default function ContactPage() { return <div className="wrap page-shell"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact/" }])).replace(/</g, "\\u003c") }} /><PageIntro eyebrow="CONTACT · 06" title="Let’s connect and make something useful."><p>I’m open to thoughtful conversations about software, learning, and collaboration. The best way to reach me is by email.</p></PageIntro><a className="email-card" href={`mailto:${site.email}`}><span className="email-icon"><Mail size={20} /></span><span><small>EMAIL</small><strong>{site.email}</strong></span><ArrowUpRight className="email-arrow" /></a><section className="contact-social"><p className="eyebrow">FIND ME AROUND THE WEB</p><SocialLinks /></section><p className="contact-note">You can also explore the <Link href="/projects/">projects</Link> I’m working on or read more <Link href="/about/">about my journey</Link>.</p></div>; }
