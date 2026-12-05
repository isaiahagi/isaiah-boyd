// All page content lives here. Edit this file to update the site.

export const site = {
  name: "Isaiah B",
  url: "https://isaiahboyd.xyz",
  email: "contact@isaiahboyd.xyz",
  roles: ["AI Engineer", "AI Researcher", "Developer"],
  summary: "I build apps, websites and games, train and build LLMs, and create 3D models.",
  description: "Isaiah B is an AI engineer, AI researcher and developer building apps, games, LLMs and 3D models. Open for commissions.",
};

export const discord = {
  id: "1313630076809510975",
  // shown until Lanyard answers
  username: "isaiahbd",
  displayName: "Isaiah",
  avatar: "b1d3ae55bcd6b875c0f6b39dbd466e20" as string | null,
  decoration: undefined as string | undefined,
};

export const links = {
  x: "https://x.com/IsaiahSrc",
  github: "https://github.com/isaiahagi",
  discord: `https://discord.com/users/${discord.id}`,
};

export type Project = {
  name: string;
  repo: string;
  description: string;
  icon: "roblox" | "rust" | "sound" | "voice";
  language: string;
  tags: string[];
  status?: string;
};

export const projects: Project[] = [
  {
    name: "roblox-ai",
    repo: "isaiahagi/roblox-ai",
    description:
      "Tons of Roblox references to grab and send to your AI agent: VFX, SFX, maps, you name it. Make sure to star the project!",
    icon: "roblox",
    language: "Python",
    tags: ["12K+ references", "For Claude Code, Codex and more"],
  },
  {
    name: "peak-rust",
    repo: "isaiahagi/peak-rust",
    description: "A new look for Rust: a full UI library for building smooth interfaces in your apps. Have fun.",
    icon: "rust",
    language: "Rust",
    tags: ["UI library"],
  },
  {
    name: "whiplash",
    repo: "isaiahagi/whiplash",
    description: "Give your agents a real chance at making good sound effects instead of spitting out random noise.",
    icon: "sound",
    language: "JavaScript",
    tags: ["Agent skill"],
    status: "In progress",
  },
  {
    name: "openspeech",
    repo: "isaiahagi/openspeech",
    description:
      "A local text-to-speech model I'm training on my home lab and computer. Start building with OpenSpeech soon!",
    icon: "voice",
    language: "Python",
    tags: ["Local TTS model"],
    status: "In training",
  },
];

/** Star count shown until GitHub answers. */
export const featuredStars = 322;

export const skills = [
  {
    name: "roblox-ui-skill",
    repo: "isaiahagi/roblox-ui-skill",
    title: "Roblox UI",
    description: "Stop making AI-slop UI in your Roblox game. Use this skill to kill it.",
    art: "roblox",
  },
  {
    name: "Gorilla-PM-Skill",
    repo: "isaiahagi/Gorilla-PM-Skill",
    title: "Gorilla player models",
    description: "Make a UG-style Gorilla Tag fan-game player model for your VR game using AI agents.",
    art: "gorilla",
  },
  {
    name: "cartoon-3d-model",
    repo: "isaiahagi/cartoon-3d-model",
    title: "Cartoon 3D models",
    description: "Make sick cartoon-style 3D assets if you use Blender. Build something with it!",
    art: "cartoon",
  },
] as const;

export const showcase = [
  {
    src: "/showcase/cartoon-car.webp",
    width: 1000,
    height: 750,
    title: "Cartoon car",
    description: "A 3D cartoon car model, built in Blender 4.4.",
    tag: "Blender 4.4",
    layout: "half",
  },
  {
    src: "/showcase/taco.webp",
    width: 1400,
    height: 1000,
    title: "Cartoon taco",
    description: "A cartoon-style taco model.",
    tag: "3D model",
    layout: "half",
  },
  {
    src: "/showcase/animal-pack.webp",
    width: 2000,
    height: 917,
    title: "Animal pack",
    description: "A pack of 3D animals, modeled using AI agents.",
    tag: "AI agents",
    layout: "full",
  },
  {
    src: "/showcase/player-model.webp",
    width: 2000,
    height: 542,
    title: "UG-style player model",
    description: "A player model I designed and 3D modeled.",
    tag: "Character",
    layout: "full",
  },
  {
    src: "/showcase/vr-map.webp",
    width: 1280,
    height: 720,
    title: "VR game map",
    description: "A map built in Unity for a VR game.",
    tag: "Unity · VR",
    layout: "full",
  },
] as const;

export const experience = [
  {
    org: "Courtwork",
    title: "Founder and 3D Artist",
    when: "2026 – Present",
    href: "https://www.meta.com/en-gb/experiences/courtwork-vr/1432852949919646/",
    linkLabel: "Meta Store page",
    logo: "/brand/courtwork.png",
  },
  {
    org: "Dusk Bot",
    title: "Contributor",
    when: "",
    href: "https://dusk.bot/",
    linkLabel: "dusk.bot",
    logo: "/brand/dusk.png",
  },
];

export const stack = [
  { name: "Python", logo: "python" },
  { name: "TypeScript", logo: "typescript" },
  { name: "JavaScript / Three.js", logo: "javascript" },
  { name: "HTML", logo: "html5" },
  { name: "CSS", logo: "css" },
  { name: "Rust", logo: "rust" },
  { name: "Luau", logo: "roblox" },
  { name: "C#", logo: null },
];
