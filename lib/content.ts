// All page content lives here. Edit this file to update the site.

export const site = {
  name: "Isaiah Boyd",
  url: "https://isaiahboyd.xyz",
  role: "Software engineer & game developer",
  location: "Palm Coast, Florida",
  email: "contact@isaiahboyd.xyz",
  description:
    "Isaiah Boyd is a software engineer and game developer in Palm Coast, Florida, working on VR/XR games, full stack development and AI.",
};

export const about = [
  "From Palm Coast, Florida",
  "Shipping updates and building products for 4+ years",
  "I build VR games, websites and AI tools",
  "I train language models on my own computer and home server",
];

export type Role = {
  org: string;
  title: string;
  summary?: string;
  metric?: { value: string; label: string };
  links: { label: string; href: string }[];
};

export const work: Role[] = [
  {
    org: "Courtwork",
    title: "Founder & Developer · VR/XR",
    metric: { value: "3,100+", label: "all-time players" },
    links: [{ label: "Discord", href: "https://discord.gg/courtworkvr" }],
  },
  {
    org: "Ding Dong Ditch!",
    title: "Co-Founder & Developer · VR/XR",
    metric: { value: "2,600+", label: "all-time players" },
    links: [{ label: "Discord", href: "https://discord.gg/zruGSeWJGd" }],
  },
  {
    org: "Basketball Heroes",
    title: "Head Developer & Manager",
    summary:
      "Multiplayer VR basketball built in Unity. I work on gameplay, physics, multiplayer and interface, and coordinate development and beta testing.",
    metric: { value: "450+", label: "all-time players" },
    links: [{ label: "Discord", href: "https://discord.gg/q6u7HD52Wj" }],
  },
  {
    org: "Dusk Bot",
    title: "Software Engineer & Contributor",
    summary:
      "Open-source AI agents: a team of bots, each with its own memory and computer, running on your own models or existing AI subscriptions.",
    links: [
      { label: "dusk.bot", href: "https://dusk.bot" },
      { label: "GitHub", href: "https://github.com/DuskBotAI/duskbot" },
    ],
  },
];

export type Entry = { title: string; summary: string; meta: string; href?: string };

export const projects: Entry[] = [
  {
    title: "roblox-ai",
    summary: "More than 12,000 Roblox UI references for AI coding assistants to study when designing interfaces.",
    meta: "200+ stars",
    href: "https://github.com/isaiahagi/roblox-ai",
  },
  {
    title: "Brickyard",
    summary: "A control surface for building Roblox games with the AI coding agents you already use.",
    meta: "Beta",
    href: "https://brickyard.ch",
  },
  {
    title: "playhead-mcp",
    summary: "An MCP server that lets agents watch local video files, with change-aware filmstrips and synced speech.",
    meta: "Python",
    href: "https://github.com/isaiahagi/playhead-mcp",
  },
  {
    title: "Opcoda",
    summary: "A small AI model trained for coding in HTML, JavaScript, CSS and Python.",
    meta: "AI model",
    href: "https://opcoda.cc",
  },
  {
    title: "PRIMAL",
    summary: "A VR fan game inspired by Gorilla Tag. I founded it.",
    meta: "VR",
  },
];

export const writing: Entry[] = [
  {
    title: "Learn AI",
    summary: "How I use coding agents, models and local AI to build games, websites and software.",
    meta: "Guide",
    href: "/learnai/",
  },
  {
    title: "Learn AI Pro",
    summary: "For people already comfortable with AI: tools, subagents, live benchmarks and training at home.",
    meta: "Guide",
    href: "/learnai/pro",
  },
];

// shown on /skills. Showcase images load straight from each repo's README, so they stay current.
// An image with a size is drawn small, in a row; one without fills the page width.
export type Skill = {
  title: string;
  summary: string;
  href: string;
  showcase?: { src: string; alt: string; size?: number }[];
};

const raw = (repo: string, path: string) => `https://raw.githubusercontent.com/isaiahagi/${repo}/HEAD/${path}`;

const portalIcon = (name: string, alt: string, size: number) => ({
  src: raw("pixel-portal-icons", `docs/${name}.gif`),
  alt,
  size,
});

export const skills: Skill[] = [
  {
    title: "cartoon-3d-model",
    summary:
      "Ask Claude for a cartoon 3D model and it writes a Blender script, renders previews, fixes what looks wrong and exports game-ready files.",
    href: "https://github.com/isaiahagi/cartoon-3d-model",
    showcase: [{ src: raw("cartoon-3d-model", "sample-preview.png"), alt: "Sample mushroom" }],
  },
  {
    title: "Gorilla-PM-Skill",
    summary:
      "A Claude skill (and a standalone pipeline) for building cartoony low-poly gorilla VR player models: one watertight mesh, rigged, weight-painted and textured, from a reference turnaround. It can match the reference (v1 head) or make an original variant in the same style (v2 head).",
    href: "https://github.com/isaiahagi/Gorilla-PM-Skill",
    showcase: [
      { src: raw("Gorilla-PM-Skill", "assets/examples/v2_turnaround.png"), alt: "v2 turnaround" },
      { src: raw("Gorilla-PM-Skill", "assets/examples/head_v1_vs_v2.png"), alt: "v1 vs v2 head" },
      { src: raw("Gorilla-PM-Skill", "assets/examples/v1_brown_turnaround.png"), alt: "v1 head, brown palette" },
    ],
  },
  {
    title: "roblox-ui-skill",
    summary:
      "A reusable Roblox UI/UX skill for Claude, Codex, and coding agents. It exists for one reason: stop AI from making bad Roblox UI. Instead of one giant prompt, it gives agents reusable guidance for Roblox-native layouts, responsive UI, gameplay HUDs, touch/controller support, motion, debugging, style direction, and anti-slop checks.",
    href: "https://github.com/isaiahagi/roblox-ui-skill",
  },
  {
    title: "pixel-portal-icons",
    summary:
      "Not really a skill, but a cool way to train your Claude for this style of icons (Claude Code custom icons).",
    href: "https://github.com/isaiahagi/pixel-portal-icons",
    showcase: [
      portalIcon("coding", "Writing code", 96),
      portalIcon("terminal", "Running commands", 96),
      portalIcon("web", "Browsing the web", 96),
      portalIcon("agents", "Running agents", 96),
      portalIcon("sleeping", "Sleeping", 96),
      portalIcon("rank_builder", "Builder badge", 64),
      portalIcon("rank_architect", "Architect badge", 64),
      portalIcon("rank_wizard", "Wizard badge", 64),
      portalIcon("rank_ascended", "Ascended badge", 64),
    ],
  },
];

export const stack:{ group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "C#", "Rust"] },
  { group: "Web & app", items: ["Next.js", "React Native", "HTML", "CSS", "PostgreSQL"] },
  { group: "Games", items: ["Unity", "Unreal Engine", "Roblox Studio", "Blender", "VR/XR"] },
  { group: "AI", items: ["Claude Code", "Codex", "RAG", "JAX", "SGLang"] },
  { group: "Interests", items: ["Local models", "Model training", "Coding agents", "3D modeling"] },
];

// Distilled from the Learn AI guide in public/learnai.
export const beliefs: { title: string; note: string }[] = [
  {
    title: "A successful build is not a working product.",
    note: "Play the game yourself. An agent saying it fixed something does not make it true.",
  },
  {
    title: "Understand your own project.",
    note: "You do not need to be a senior engineer to make something cool, but knowing your own code saves you later.",
  },
  {
    title: "Core first, features second.",
    note: "Build one system at a time and get the actual gameplay working before anything extra.",
  },
  {
    title: "Use what works.",
    note: "No loyalty to one model or company. Benchmarks help, but testing on your own project decides.",
  },
  { title: "Just build stuff.", note: "Experiment, learn from it and keep going." },
];

export const socials: { label: string; handle: string; href: string }[] = [
  { label: "X", handle: "@IsaiahSrc", href: "https://x.com/IsaiahSrc" },
  { label: "TikTok", handle: "@izzyytech", href: "https://www.tiktok.com/@izzyytech" },
  { label: "GitHub", handle: "isaiahagi", href: "https://github.com/isaiahagi" },
];

// shown by components/discord-profile.tsx. The other values are used if Lanyard can't be reached.
export const discord = {
  id: "1313630076809510975",
  username: "isaiahbd",
  displayName: "isaiah",
  avatar: "f60eb94a10a34a6d68a7e6ffe139410a",
  decoration: "a_33656b7ed12cde00c1826b654cf65590",
};
