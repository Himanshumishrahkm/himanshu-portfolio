import Link from "next/link";
import { site } from "@/config/site";
import { SocialLinks } from "@/components/SocialLinks";
export function Footer() { return <footer className="site-footer"><div><Link href="/" className="brand"><span className="brand-mark">HM</span><span>{site.name}</span></Link><p>Building a thoughtful foundation in software engineering.</p></div><SocialLinks compact /><span className="copyright">© {new Date().getFullYear()} Himanshu Mishra</span></footer>; }
