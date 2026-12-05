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
  "I've been building skills, plugins and MCPs for AI users and everyday people, and games for my friends, my family and whole game communities, so everyone gets a fun experience.",
  "I'm open to questions about AI! I love talking about it and using it as a dev tool. I do vibecode some apps, but I actually understand what's happening behind the code.",
];

export type Role = {
  org: string;
  title: string;
  href: string;
  logo: string;
};

const courtwork = "https://www.meta.com/en-gb/experiences/courtwork-vr/1432852949919646/";

export const work: Role[] = [
  { org: "Courtwork", title: "Comic book basketball VR game", href: courtwork, logo: "/projects/courtwork.png" },
  { org: "Coder Social", title: "Software Engineer & Head of Design", href: "https://codersocial.com", logo: "/work/codersocial.png" },
  { org: "BB Heroes VR", title: "Head Developer · 3D Modeler · Unity Developer", href: "https://bbheroesvr.com", logo: "/work/bbheroes.png" },
  { org: "Dusk Bot", title: "Contributor", href: "https://dusk.bot", logo: "/work/dusk.png" },
];

export type Project = {
  title: string;
  tagline: string; // shown beside the name in the list
  summary: string;
  logo: string;
  image?: string; // preview shown on hover and in the grid
  site?: string;
  repo?: string;
  discord?: string;
};

export const projects: Project[] = [
  {
    title: "Courtwork",
    tagline: "Comic book basketball in VR",
    summary: "A basketball VR game for Meta Quest with realistic gameplay and a comic book design.",
    logo: "/projects/courtwork.png",
    site: courtwork,
    discord: "https://discord.gg/courtworkvr",
  },
  {
    title: "Opcoda",
    tagline: "A home for local models",
    summary: "A small app that gives your local models a home, where they can create, edit, delete and manage files and folders.",
    logo: "/projects/opcoda.svg",
    image: "/projects/opcoda-preview.png",
    site: "https://opcoda.cc",
    repo: "https://github.com/isaiahagi/Opcoda",
  },
  {
    title: "Brickyard",
    tagline: "AI agents for Roblox Studio",
    summary: "A control surface for building Roblox games with the AI coding agents you already use. Free, open source, no keys.",
    logo: "/projects/brickyard.png",
    image: "/projects/brickyard-preview.png",
    site: "https://brickyard.ch",
    repo: "https://github.com/isaiahagi/brickyard",
  },
  {
    title: "playhead-mcp",
    tagline: "Let agents watch video",
    summary:
      "An MCP server that lets Claude, Codex and other agents watch local video: what changed on screen, what was said, when it got loud.",
    logo: "/projects/playhead.svg",
    repo: "https://github.com/isaiahagi/playhead-mcp",
  },
  {
    title: "unity-local-mcp",
    tagline: "Local models in Unity",
    summary: "An MCP server that connects local AI models and agents to the Unity editor.",
    logo: "/projects/unity-local-mcp.svg",
    repo: "https://github.com/isaiahagi/unity-local-mcp",
  },
  {
    title: "roblox-ai",
    tagline: "12,000+ Roblox UI references",
    summary: "A curated collection of over 12,000 Roblox UI references for AI coding assistants to study as design inspiration.",
    logo: "/logos/roblox.svg",
    repo: "https://github.com/isaiahagi/roblox-ai",
  },
];

// shown on /skills. Showcase images load straight from each repo's README, so they stay current.
// An image with a size is drawn small, in a row; one without fills the page width.
export type Skill = {
  title: string;
  tagline: string;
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
    tagline: "Cartoon 3D models from Blender",
    summary:
      "Ask Claude for a cartoon 3D model and it writes a Blender script, renders previews, fixes what looks wrong and exports game-ready files.",
    href: "https://github.com/isaiahagi/cartoon-3d-model",
    showcase: [{ src: raw("cartoon-3d-model", "sample-preview.png"), alt: "Sample mushroom" }],
  },
  {
    title: "Gorilla-PM-Skill",
    tagline: "Low-poly gorilla VR models",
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
    tagline: "Better Roblox UI from AI",
    summary:
      "A reusable Roblox UI/UX skill for Claude, Codex and coding agents. It exists for one reason: stop AI from making bad Roblox UI. Reusable guidance for Roblox-native layouts, responsive UI, gameplay HUDs, touch/controller support, motion, debugging, style direction and anti-slop checks.",
    href: "https://github.com/isaiahagi/roblox-ui-skill",
  },
  {
    title: "pixel-portal-icons",
    tagline: "Pixel icons for Claude Code",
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

export type Tool = { name: string; logo: string };
export const craft: { group: string; items: Tool[] }[] = [
  {
    group: "Build",
    items: [
      { name: "TypeScript", logo: "typescript" },
      { name: "JavaScript", logo: "javascript" },
      { name: "HTML", logo: "html5" },
      { name: "React", logo: "react" },
      { name: "Next.js", logo: "nextdotjs" },
      { name: "Rust", logo: "rust" },
      { name: "Python", logo: "python" },
    ],
  },
  {
    group: "Design",
    items: [
      { name: "CSS", logo: "css" },
      { name: "Figma", logo: "figma" },
      { name: "Photopea", logo: "photopea" },
    ],
  },
  {
    group: "Ship",
    items: [
      { name: "Cloudflare", logo: "cloudflare" },
      { name: "Vercel", logo: "vercel" },
    ],
  },
  {
    group: "AI",
    items: [
      { name: "Claude Code", logo: "claude" },
      { name: "Codex", logo: "codex" },
      { name: "Ollama", logo: "ollama" },
      { name: "OpenCode", logo: "opencode" },
      { name: "xAI", logo: "xai" },
      { name: "Antigravity", logo: "antigravity" },
    ],
  },
  {
    group: "Games",
    items: [
      { name: "Roblox Studio", logo: "roblox" },
      { name: "Unity", logo: "unity" },
      { name: "Unreal Engine", logo: "unrealengine" },
      { name: "Blender", logo: "blender" },
    ],
  },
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
