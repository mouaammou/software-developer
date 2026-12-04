/**
 * The 1337 cursus as data: read by the Holy Graph, the CV page and the
 * command palette, so a project is only ever described once.
 *
 * Every node declares a ring + an angle rather than x/y percentages;
 * positions are derived with polar math in HolyGraph.tsx.
 */
export type Tone = "primary" | "secondary" | "muted";

export type ProjectNode = {
  id: string;
  name: string;
  /** 0 = center (Libft), 1–4 = orbit index */
  ring: 0 | 1 | 2 | 3 | 4;
  /** degrees; 0 = right, 90 = bottom, -90 = top (clockwise) */
  angle: number;
  /** diameter as % of the canvas width */
  size: number;
  tone: Tone;
  summary: string;
  stack: string;
  year: string;
  /** public GitHub repository, when there is one */
  repo?: string;
  /** slug of the matching case study in projects.data.ts */
  caseStudy?: string;
};

/** Orbit radii as % of the canvas (center = 50,50). All rings fit on screen. */
export const RING_RADII = [0, 13, 24, 35, 45.5] as const;

export const nodes: ProjectNode[] = [
  // ————— Center: where everything starts —————
  {
    id: "libft",
    name: "Libft",
    ring: 0,
    angle: 0,
    size: 11,
    tone: "primary",
    summary: "The core C library that powers the rest of the cursus work.",
    stack: "C, memory, utilities, strings",
    year: "2023",
    repo: "https://github.com/mouaammou/libft-42",
  },

  // ————— Ring 1: foundations —————
  {
    id: "ft_printf",
    name: "ft_printf",
    ring: 1,
    angle: -40,
    size: 9.5,
    tone: "primary",
    summary: "A formatted output library that established the foundation for the rest of the C path.",
    stack: "C, variadic functions, formatting",
    year: "2023",
  },
  {
    id: "get_next_line",
    name: "get_next_line",
    ring: 1,
    angle: 95,
    size: 9.5,
    tone: "primary",
    summary: "Buffered line reader built around file descriptors, state and reusable parsing logic.",
    stack: "C, file descriptors, buffering",
    year: "2023",
    repo: "https://github.com/mouaammou/get_next_line-42",
  },
  {
    id: "born2beroot",
    name: "Born2beroot",
    ring: 1,
    angle: 205,
    size: 9.5,
    tone: "primary",
    summary: "Linux hardening, system administration and secure VM configuration.",
    stack: "Linux, Bash, security, system admin",
    year: "2023",
    repo: "https://github.com/mouaammou/born2beroot-42",
  },

  // ————— Ring 2: algorithms & first systems —————
  {
    id: "push_swap",
    name: "push_swap",
    ring: 2,
    angle: 215,
    size: 9.5,
    tone: "primary",
    summary: "Stack-based sorting with aggressive instruction minimization and algorithm tuning.",
    stack: "C, data structures, sorting",
    year: "2023",
  },
  {
    id: "philosophers",
    name: "Philosophers",
    ring: 2,
    angle: 152,
    size: 10,
    tone: "primary",
    summary: "Threading, synchronization and deadlock handling under strict timing constraints.",
    stack: "C, pthreads, concurrency, mutexes",
    year: "2024",
  },
  {
    id: "so_long",
    name: "so_long",
    ring: 2,
    angle: 12,
    size: 8.5,
    tone: "muted",
    summary: "A small 2D game built around map parsing, sprites and win-state validation.",
    stack: "C, MiniLibX, game loop",
    year: "2024",
  },
  {
    id: "exam_rank_02",
    name: "Exam 02",
    ring: 2,
    angle: 90,
    size: 8.5,
    tone: "secondary",
    summary: "Timed exam validating the C foundations under pressure.",
    stack: "C, algorithms, timed delivery",
    year: "2023",
  },
  {
    id: "cub3d",
    name: "cub3d",
    ring: 2,
    angle: 288,
    size: 10,
    tone: "primary",
    summary: "Ray-casting engine with textured walls, input handling and classic 3D rendering.",
    stack: "C, MiniLibX, ray casting, math",
    year: "2024",
    repo: "https://github.com/mouaammou/cub3d",
  },

  // ————— Ring 3: real systems —————
  {
    id: "minishell",
    name: "minishell",
    ring: 3,
    angle: 30,
    size: 11,
    tone: "primary",
    summary: "A shell implementation with pipes, redirections, signals, parsing and execution trees.",
    stack: "C, Unix, parsing, process control",
    year: "2024",
    repo: "https://github.com/mouaammou/minishell-42",
  },
  {
    id: "netpractice",
    name: "NetPractice",
    ring: 3,
    angle: 118,
    size: 9,
    tone: "muted",
    summary: "Networking practice focused on subnetting, routing tables and IP addressing.",
    stack: "Networking, IP routing, subnetting",
    year: "2023",
  },
  {
    id: "cpp_modules",
    name: "CPP Modules",
    ring: 3,
    angle: 190,
    size: 9.5,
    tone: "primary",
    summary: "A set of C++ training modules covering object-oriented design and templates.",
    stack: "C++, OOP, templates, STL",
    year: "2024",
  },
  {
    id: "exam_rank_03",
    name: "Exam 03",
    ring: 3,
    angle: 262,
    size: 8.5,
    tone: "secondary",
    summary: "Exam work focused on compact problem solving under time constraints.",
    stack: "C, algorithms, timed delivery",
    year: "2024",
  },

  // ————— Ring 4: advanced track —————
  {
    id: "webserv",
    name: "webserv",
    ring: 4,
    angle: 230,
    size: 11,
    tone: "primary",
    summary: "HTTP/1.1 server from scratch with routing, CGI, static file serving and non-blocking I/O.",
    stack: "C++, Linux sockets, epoll, CGI",
    year: "2024",
    repo: "https://github.com/mouaammou/WEBSERVE",
  },
  {
    id: "ft_irc",
    name: "ft_irc",
    ring: 4,
    angle: 285,
    size: 9,
    tone: "muted",
    summary: "IRC server project with socket management, channels, users and command handling.",
    stack: "C++, sockets, server state",
    year: "2024",
    repo: "https://github.com/mouaammou/IRC_SERVER",
  },
  {
    id: "exam_rank_05",
    name: "Exam 05",
    ring: 4,
    angle: -25,
    size: 8.5,
    tone: "secondary",
    summary: "A more advanced exam challenge showing breadth across the later C++ track.",
    stack: "C++, problem solving, speed",
    year: "2025",
  },
  {
    id: "inception",
    name: "inception",
    ring: 4,
    angle: 120,
    size: 10,
    tone: "primary",
    summary: "Multi-service infrastructure with isolated containers, volumes and reverse proxying.",
    stack: "Docker, Docker Compose, NGINX, MariaDB",
    year: "2024",
    repo: "https://github.com/mouaammou/inception",
  },
  {
    id: "ft_transcendence",
    name: "ft_transcendence",
    ring: 4,
    angle: 50,
    size: 12.5,
    tone: "primary",
    summary: "Real-time multiplayer platform with chat, auth, social features and live game state.",
    stack: "JavaScript, WebSockets, PostgreSQL, Docker",
    year: "2025",
    repo: "https://github.com/mouaammou/ft_transcendence",
    caseStudy: "ft-transcendence",
  },
];

/** Cursus projects, not counting the timed exams. */
export const cursusProjectCount = nodes.filter((n) => n.tone !== "secondary").length;
