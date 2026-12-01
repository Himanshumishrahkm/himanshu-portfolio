import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Code2, MapPin } from "lucide-react";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { ProjectCard } from "@/components/ProjectCard";
import { SocialLinks } from "@/components/SocialLinks";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import profilePhoto from "@/profileImage/profile.jpeg";
export const metadata = pageMetadata("Himanshu Mishra | Software Developer", site.description, "/");
export default function HomePage() { return <>
  <section className="hero wrap"><div className="hero-copy"><p className="eyebrow"><span className="status-dot" /> SOFTWARE DEVELOPER · INDIA</p><h1>Hi, I’m<br /><span>Himanshu Mishra.</span></h1><p className="hero-description">A software developer and B.Tech IT student interested in backend engineering, full-stack development, and building practical software.</p><div className="hero-actions"><Link href="/projects/" className="button button-primary">Explore projects <ArrowUpRight size={17} /></Link><Link href="/contact/" className="button button-quiet">Get in touch <ArrowRight size={16} /></Link></div><SocialLinks /></div><div className="hero-aside"><div className="portrait-placeholder"><Image src={profilePhoto} alt="Portrait of Himanshu Mishra" fill priority sizes="(max-width: 760px) 100vw, 340px" className="portrait-image" /><div className="portrait-grid" aria-hidden="true" /><span className="portrait-caption"><span className="status-dot" /> HIMANSHU MISHRA</span><span className="portrait-note">SOFTWARE<br />DEVELOPER</span></div><div className="aside-caption"><MapPin size={14} /> Based in India <span>·</span> Building with intent</div></div><a className="scroll-cue" href="#intro"><ArrowDown size={14} /> SCROLL TO EXPLORE</a></section>
  <section id="intro" className="section wrap intro-section"><div className="section-label"><span>01</span> A LITTLE INTRO</div><div className="intro-main"><h2>Curiosity for how things work.<br /><em>Care for what we build.</em></h2><p>I’m currently in my third year of a B.Tech in Information Technology. I enjoy exploring the systems behind useful products—from thoughtful data models to dependable APIs and clear interfaces.</p><Link className="text-link" href="/about/">More about me <ArrowRight size={15} /></Link></div></section>
  <section className="section wrap"><div className="section-heading"><div><p className="eyebrow">SELECTED WORK</p><h2>Projects in progress<br />and practice.</h2></div><Link href="/projects/" className="text-link">All projects <ArrowRight size={15} /></Link></div><div className="project-grid">{projects.slice(0, 2).map((project, i) => <ProjectCard key={project.slug} project={project} index={i} />)}</div></section>
  <section className="skills-band"><div className="wrap skills-band-inner"><div><p className="eyebrow">TOOLS & CRAFT</p><h2>Building blocks<br />I’m working with.</h2><Link href="/skills/" className="text-link">Explore all skills <ArrowRight size={15} /></Link></div><div className="skills-preview">{skills.slice(0, 4).map((group) => <div key={group.category}><span>{group.category}</span><p>{group.items.join(" · ")}</p></div>)}</div></div></section>
  <section className="contact-banner wrap"><div><p className="eyebrow"><Code2 size={14} /> NEXT UP</p><h2>Good work starts<br />with a conversation.</h2></div><Link href="/contact/" className="round-link" aria-label="Go to contact page"><ArrowUpRight /></Link></section>
  </>; }
