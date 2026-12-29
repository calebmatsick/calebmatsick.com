export type ProjectCategory = "Game" | "Video" | "Tool" | "Project";

export type ProjectStatus = "Live" | "In Progress" | "Coming Soon" | "Archived";

export interface ProjectLink {
  label: string;
  url: string;
  internal?: boolean;
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  description: string;
  tags?: string[];
  featured?: boolean;
  links: ProjectLink[];
}

export const projects: Project[] = [
  {
    id: "chartle",
    title: "Chartle",
    category: "Game",
    status: "In Progress",
    description:
      "A daily chart-guessing game currently in development. More details and a playable link coming soon.",
    tags: ["game", "web"],
    featured: true,
    // Once deployed at chartle.calebmatsick.com, set status to "Live" and uncomment:
    // links: [{ label: "Play Chartle", url: "https://chartle.calebmatsick.com" }],
    links: [],
  },
  {
    id: "videos",
    title: "Videos",
    category: "Video",
    status: "Coming Soon",
    description:
      "Short walkthroughs and notes on security engineering, software development, and side projects.",
    tags: ["security", "dev"],
    featured: true,
    // Add links when ready, e.g.:
    // links: [{ label: "Watch on YouTube", url: "https://youtube.com/@..." }],
    links: [],
  },
];

export const featuredProjects: Project[] = projects.filter(
  (project) => project.featured
);
