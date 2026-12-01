export type Project = { slug: string; name: string; category: string; description: string; stack: string[]; github?: string; demo?: string };
export const projects: Project[] = [
  { slug: "taskflow", name: "TaskFlow", category: "Project & task management", description: "A project and task management application for organizing projects and tracking tasks.", stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"] },
  { slug: "loop", name: "LOOP", category: "Dating application", description: "A dating application concept with user profiles, authentication, and photo-based profile functionality.", stack: ["React.js", "Node.js", "Express.js", "MongoDB"] },
  { slug: "personal-portfolio", name: "Personal Portfolio", category: "Personal website", description: "A personal developer portfolio focused on a clear professional identity and discoverable, useful project information.", stack: ["Next.js", "TypeScript", "Tailwind CSS"] }
];
