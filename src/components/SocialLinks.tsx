import { ArrowUpRight, Camera, BriefcaseBusiness, Code2 } from "lucide-react";
import { site } from "@/config/site";
const icons = { GitHub: Code2, LinkedIn: BriefcaseBusiness, LeetCode: Code2, Instagram: Camera };
export function SocialLinks({ compact = false }: { compact?: boolean }) {
  return <div className="social-links">{site.social.map(({ name, href }) => { const Icon = icons[name as keyof typeof icons]; return <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={`${name} profile`} className={compact ? "social-icon" : "social-link"}>{!compact && name}<Icon size={16} aria-hidden="true" />{!compact && <ArrowUpRight size={13} aria-hidden="true" />}</a>; })}</div>;
}
