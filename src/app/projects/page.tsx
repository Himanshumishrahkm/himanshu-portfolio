import { PageIntro } from "@/components/PageIntro";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/structured-data";
export const metadata = pageMetadata("Projects", "A selection of software projects by Himanshu Mishra, including TaskFlow, LOOP, and a personal portfolio.", "/projects/");
export default function ProjectsPage() { return <div className="wrap page-shell"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Projects", path: "/projects/" }])).replace(/</g, "\\u003c") }} /><PageIntro eyebrow="PROJECTS · 04" title="Ideas, explored through code."><p>Selected application concepts and personal work. Repository and live demo links will appear here when their URLs are confirmed.</p></PageIntro><div className="project-grid project-grid-all">{projects.map((project, i) => <ProjectCard key={project.slug} project={project} index={i} />)}</div></div>; }
