export type ProjectCategory = "Game" | "Video" | "Tool" | "Project";

export interface ProjectLink {
  label: string;
  url: string;
  internal?: boolean;
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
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
    description:
      "A Wordle-inspired daily stock-chart guessing game. Identify a mystery public company from its 1-year price chart (with prices hidden) using Sector, Market Cap, Revenue, P/E Ratio, and Founded Year clues across Standard and Hard modes.",
    tags: ["game", "stocks", "react"],
    featured: true,
    links: [{ label: "Play Chartle", url: "https://chartle.calebmatsick.com" }],
  },
  {
    id: "year-in-review-presentation",
    title: "Year-in-Review Financial Presentation",
    category: "Tool",
    description:
      "A config-driven React + TypeScript presentation framework for annual family financial reviews with auto-calculated Sankey flows, net worth charts, and 1:1 PDF export.",
    tags: ["react", "typescript", "finance"],
    featured: true,
    links: [
      {
        label: "GitHub",
        url: "https://github.com/calebmatsick/year-in-review-presentation",
      },
    ],
  },
  {
    id: "videos",
    title: "Videos",
    category: "Video",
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
