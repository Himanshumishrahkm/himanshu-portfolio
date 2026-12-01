import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { skills } from "@/data/skills";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/structured-data";
export const metadata = pageMetadata("Skills", "Technologies and computer science topics Himanshu Mishra is learning and using in personal projects.", "/skills/");
export default function SkillsPage() { return <div className="wrap page-shell"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Skills", path: "/skills/" }])).replace(/</g, "\\u003c") }} /><PageIntro eyebrow="SKILLS · 03" title="A toolkit in the making."><p>Technologies and foundations I’m learning through coursework, practice, and personal projects. This is a snapshot of what I’m working with—without arbitrary ratings.</p></PageIntro><div className="skill-groups">{skills.map((group, i) => <section className="skill-group" key={group.category}><span className="skill-number">0{i + 1}</span><h2>{group.category}</h2><ul className="tag-list">{group.items.map((item) => <li key={item}>{item}</li>)}</ul></section>)}</div><div className="page-next"><span>See these tools in context</span><Link href="/projects/">Projects <ArrowRight size={15} /></Link></div></div>; }
