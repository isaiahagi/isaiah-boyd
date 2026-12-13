// All page content lives here. Edit this file to update the site.

export const site = {
  name: "Isaiah Boyd",
  url: "https://isaiahboyd.xyz",
  email: "contact@isaiahboyd.xyz",
  title: "Researcher and Developer",
  description: "Isaiah Boyd is a researcher and developer: founder of Courtwork VR, Unity developer, and FX and 3D artist.",
};

/** Used by Lanyard for the live avatar. The account has to stay in the Lanyard Discord server. */
export const discordId = "1313630076809510975";

export const contacts = [
  { label: "Email", handle: site.email, href: `mailto:${site.email}`, icon: "mail" },
  { label: "Discord", handle: "isaiahbd", href: `https://discord.com/users/${discordId}`, icon: "discord" },
  { label: "X", handle: "IsaiahSrc", href: "https://x.com/IsaiahSrc", icon: "x" },
  { label: "TikTok", handle: "izzyytech", href: "https://www.tiktok.com/@izzyytech", icon: "tiktok" },
];

export const about = "Researcher and developer. I'm building @ Courtwork VR :0 and spending my free time using AI tools.";

export const experience = [
  {
    when: "2026 – Now",
    role: "Founder and Unity Developer",
    org: "Courtwork VR",
    href: "https://www.meta.com/en-gb/experiences/courtwork-vr/1432852949919646/",
  },
  { when: "2026 – Now", role: "Community Lead and Programmer", org: "Basketball Heroes VR" },
  { when: "2025", role: "Community Manager", org: "Ape-Lab" },
];

export const publications = [
  {
    title: "Four big asks on one small PC: gpt-oss-20b, Qwen4-35B-A3B, DeepSeek-R1 and Gemma 4 12B on a CPU",
    href: "https://github.com/isaiahagi/cpu/blob/main/papers/09-four-big-asks-on-one-small-pc.md",
    meta: "Self-published technical report, December 2026",
    summary:
      "Four speed targets on a Ryzen 7 5700G with 16 GB of RAM and no graphics card. One was passed: gpt-oss-20b at 11.6 tokens per second in a real chat.",
  },
];

export const gameDev = [
  "FX and 3D artist.",
  "Great with Unity and Unreal Engine (Unity 6 and Unreal Engine 5.9).",
  "Tried Roblox Studio and almost thought it was worse than Blender 4.4 ☠️.",
];

export const languages = ["Python", "Rust", "C#", "C++", "C", "JavaScript", "Three.js", "HTML", "CSS"];

/** For the memory bandwidth study at /research. */
export const paperInfo = {
  note: "Self-published technical report from the cpu project (CC BY 4.0). It has not been peer reviewed.",
  repo: "isaiahagi/cpu",
};

export const showcase = [
  {
    src: "/showcase/cartoon-car.webp",
    width: 1000,
    height: 750,
    title: "Cartoon car",
    description: "A 3D cartoon car model, built in Blender 4.4.",
  },
  {
    src: "/showcase/taco.webp",
    width: 1400,
    height: 1000,
    title: "Cartoon taco",
    description: "A cartoon-style taco model.",
  },
  {
    src: "/showcase/animal-pack.webp",
    width: 2000,
    height: 917,
    title: "Animal pack",
    description: "A pack of 3D animals, modeled using AI agents.",
  },
  {
    src: "/showcase/player-model.webp",
    width: 2000,
    height: 542,
    title: "UG-style player model",
    description: "A player model I designed and 3D modeled.",
  },
  {
    src: "/showcase/vr-map.webp",
    width: 1280,
    height: 720,
    title: "VR game map",
    description: "A map built in Unity for a VR game.",
  },
] as const;
