// All page content lives here. Edit this file to update the site.

export const site = {
  name: "Isaiah Boyd",
  url: "https://isaiahboyd.xyz",
  role: "AI student & game developer",
  location: "Palm Coast, Florida",
  email: "contact@isaiahboyd.xyz",
  description:
    "Isaiah Boyd is an AI student and game developer. He builds games in Roblox Studio, Unity and Unreal Engine, and makes skills, plugins and MCPs for people who use AI.",
};

export const links = {
  github: "https://github.com/isaiahagi",
  x: "https://x.com/IsaiahSrc",
  discord: "https://discord.com/users/1313630076809510975",
};

export const about = [
  "I'm an artificial intelligence student. I work on games inside game engines such as Roblox Studio, Unity and Unreal Engine.",
  "I've been building skills, plugins and MCPs for AI users and everyday people, and games for my friends, my family and whole game communities, so everyone gets a fun experience.",
  "I'm open to questions about AI! I love talking about it and using it as a dev tool. I do vibecode some apps, but I actually understand what's happening behind the code.",
];

export type Role = {
  org: string;
  title: string;
  summary?: string;
  href: string;
};

export const work: Role[] = [
  {
    org: "Coder Social",
    title: "Software Engineer & Head of Design",
    href: "https://codersocial.com",
  },
  {
    org: "BB Heroes VR",
    title: "Head Developer · 3D Modeler · Unity Developer",
    href: "https://bbheroesvr.com",
  },
  {
    org: "Dusk Bot",
    title: "Contributor",
    href: "https://dusk.bot",
  },
];

export type Project = {
  title: string;
  summary: string;
  tag: string;
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    title: "Opcoda",
    summary: "A small app that gives your local models a home, where they can create, edit, delete and manage files and folders.",
    tag: "Local AI",
    links: [
      { label: "Site", href: "https://opcoda.cc" },
      { label: "GitHub", href: "https://github.com/isaiahagi/Opcoda" },
    ],
  },
  {
    title: "Brickyard",
    summary:
      "A control surface for building Roblox games with the AI coding agents you already use. Free, open source, no keys.",
    tag: "Beta",
    links: [
      { label: "Site", href: "https://brickyard.ch" },
      { label: "GitHub", href: "https://github.com/isaiahagi/brickyard" },
    ],
  },
  {
    title: "playhead-mcp",
    summary:
      "An MCP server that lets Claude, Codex and other agents watch local video: what changed on screen, what was said, when it got loud.",
    tag: "MCP",
    links: [{ label: "GitHub", href: "https://github.com/isaiahagi/playhead-mcp" }],
  },
  {
    title: "unity-local-mcp",
    summary: "An MCP server that connects local AI models and agents to the Unity editor.",
    tag: "MCP",
    links: [{ label: "GitHub", href: "https://github.com/isaiahagi/unity-local-mcp" }],
  },
  {
    title: "roblox-ai",
    summary: "A curated collection of over 12,000 Roblox UI references for AI coding assistants to study as design inspiration.",
    tag: "Reference",
    links: [{ label: "GitHub", href: "https://github.com/isaiahagi/roblox-ai" }],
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
      "A reusable Roblox UI/UX skill for Claude, Codex and coding agents. It exists for one reason: stop AI from making bad Roblox UI. Reusable guidance for Roblox-native layouts, responsive UI, gameplay HUDs, touch/controller support, motion, debugging, style direction and anti-slop checks.",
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

export const craft: { group: string; items: string[] }[] = [
  { group: "Build", items: ["TypeScript", "JavaScript", "HTML", "React", "Next.js", "Rust", "Python"] },
  { group: "Design", items: ["CSS", "Figma", "Photopea"] },
  { group: "Ship", items: ["Cloudflare", "Vercel"] },
  { group: "AI", items: ["Claude Code", "Codex", "Ollama", "OpenCode", "xAI", "Antigravity"] },
];

export const socials: { label: string; handle: string; href: string }[] = [
  { label: "GitHub", handle: "isaiahagi", href: links.github },
  { label: "X", handle: "@IsaiahSrc", href: links.x },
  { label: "TikTok", handle: "@izzyytech", href: "https://www.tiktok.com/@izzyytech" },
];

// shown by components/discord-profile.tsx. The other values are used if Lanyard can't be reached.
export const discord = {
  id: "1313630076809510975",
  username: "isaiahbd",
  displayName: "isaiah",
  avatar: "f60eb94a10a34a6d68a7e6ffe139410a",
  decoration: "a_33656b7ed12cde00c1826b654cf65590",
};
