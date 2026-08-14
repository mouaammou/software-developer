export type Project = {
  index: string;
  title: string;
  type: string;
  /** one short line — the card is meant to be read at a glance */
  description: string;
  /** shown as chips under the description */
  tech: string[];
  year: string;
  /** project accent colour — used for bars, rings and tiles */
  hue: string;
  /** folder name under /public/projects */
  folder: string;
  imageCount: number;
  /** TODO: add when a deployment is public — the button hides itself otherwise */
  liveUrl?: string;
  /** TODO: add the repository URL — the button hides itself otherwise */
  repoUrl?: string;
};

export const projects: Project[] = [
  {
    index: "01",
    title: "School Management Platform",
    type: "Client delivery — Exchange Lab",
    description:
      "A school management platform delivered end to end, with role-based interfaces for students, teachers and admins, plus reporting dashboards used daily.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "Moodle API"],
    year: "2025",
    hue: "#d9450c",
    folder: "project-1",
    imageCount: 6,
  },
  {
    index: "02",
    title: "ft_transcendence",
    type: "Real-time multiplayer platform",
    description:
      "A multiplayer game platform with live chat and friends, low-latency state sync over WebSockets, OAuth 2.0 with 2FA, fully containerised.",
    tech: ["TypeScript", "WebSockets", "PostgreSQL", "Docker"],
    year: "2025",
    hue: "#c6ff3d",
    folder: "project-2",
    imageCount: 7,
  },
  {
    index: "03",
    title: "Webserv",
    type: "HTTP/1.1 web server",
    description:
      "An HTTP/1.1 server written from scratch — non-blocking I/O with epoll, request parsing, routing, static files and CGI execution.",
    tech: ["C++", "Linux sockets", "epoll", "CGI"],
    year: "2024",
    hue: "#d9450c",
    folder: "project-3",
    imageCount: 6,
  },
  {
    index: "04",
    title: "Inception",
    type: "Container infrastructure",
    description:
      "A multi-container infrastructure from custom Dockerfiles — isolated services, persistent volumes and an NGINX reverse proxy over TLS.",
    tech: ["Docker", "Docker Compose", "NGINX", "MariaDB"],
    year: "2024",
    hue: "#c6ff3d",
    folder: "project-4",
    imageCount: 6,
  },
];

export function projectImages(project: Project): string[] {
  return Array.from(
    { length: project.imageCount },
    (_, i) => `/projects/${project.folder}/${i + 1}.png`
  );
}

export function projectCover(project: Project): string {
  return `/projects/${project.folder}/1.png`;
}
