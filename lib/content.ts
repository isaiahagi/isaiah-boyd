// All page content lives here. Edit this file to update the site.

export const site = {
  name: "Isaiah Boyd",
  url: "https://isaiahboyd.xyz",
  email: "contact@isaiahboyd.xyz",
  title: "FX Artist, 3D Modeler and sometimes coder",
  description:
    "Isaiah Boyd is an FX artist and 3D modeler working in Unity, Roblox and Unreal. He is the founder of Courtwork VR.",
};

export const discordId = "1313630076809510975";

export const contacts = [
  { label: "Email", handle: site.email, href: `mailto:${site.email}`, icon: "mail" },
  { label: "Discord", handle: "isaiahbd", href: `https://discord.com/users/${discordId}`, icon: "discord" },
  { label: "X", handle: "IsaiahSrc", href: "https://x.com/IsaiahSrc", icon: "x" },
  { label: "TikTok", handle: "izzyytech", href: "https://www.tiktok.com/@izzyytech", icon: "tiktok" },
];

export const about =
  "I love making FX for different engines like Unity, Roblox and Unreal. I sometimes code in Python, C#, HTML and JavaScript.";

export const experience = [
  {
    when: "2026 – Present",
    org: "Courtwork VR",
    role: "Founder, FX Artist and 3D Modeler",
    href: "https://www.meta.com/en-gb/experiences/courtwork-vr/1432852949919646/",
  },
  { when: "2026", org: "Hoop World VR", role: "Full Stack Developer and 3D Modeler" },
];

export const stack = [
  { name: "Python" },
  { name: "HTML" },
  { name: "C#" },
  { name: "JavaScript + Three.js" },
  { name: "Go", note: "a bit" },
];

/** For the memory bandwidth study at /research. */
export const paperInfo = {
  note: "Self-published technical report from the cpu project (CC BY 4.0). It has not been peer reviewed.",
  repo: "isaiahagi/cpu",
};

type Work = {
  title: string;
  /** One line shown under the player. */
  note: string;
  /** File name in public/work/thumbs, without the extension. */
  thumb: string;
  image: string;
  /** Silent looping clip; `image` is its poster. */
  video?: string;
  /** Stills that should be seen whole sit on this color instead of filling the player. */
  backdrop?: string;
};

/** The work list, in order. Clips are cropped from the Unity recordings to hide the editor. */
export const work: Work[] = [
  { title: "Hell FX", note: "A pink burst collapsing into a blue black hole", thumb: "hell-fx", image: "/work/hell-fx.webp", video: "/work/hell-fx.mp4" },
  { title: "God Emperor Doom", note: "A tunnel of green glass panels around a white core", thumb: "god-emperor-doom", image: "/work/god-emperor-doom.webp", video: "/work/god-emperor-doom.mp4" },
  { title: "Redurpt", note: "Lava cracks and fire columns breaking through a court", thumb: "redurpt", image: "/work/redurpt.webp", video: "/work/redurpt.mp4" },
  { title: "Blackout", note: "Black and white comic-style explosions with speed lines", thumb: "blackout", image: "/work/blackout.webp", video: "/work/blackout.mp4" },
  { title: "Broken Glass", note: "Dark red shards crossing over a hoop", thumb: "broken-glass", image: "/work/broken-glass.webp", video: "/work/broken-glass.mp4" },
  { title: "J.T.F.M. Destroyer", note: "A green beam hitting the court and opening into a dome", thumb: "destroyer", image: "/work/destroyer.webp", video: "/work/destroyer.mp4" },
  { title: "Pyramid court", note: "Flying around a basketball court in front of the pyramids", thumb: "pyramid-court", image: "/work/pyramid-court.webp", video: "/work/pyramid-court.mp4" },
  { title: "Player model", note: "Gorilla player model from four angles", thumb: "player-model", image: "/showcase/player-model.webp", backdrop: "#5e5e5e" },
  { title: "Cartoon car", note: "A dark sports car", thumb: "cartoon-car", image: "/showcase/cartoon-car.webp" },
  { title: "Cartoon taco", note: "A stuffed taco with thick black outlines", thumb: "taco", image: "/showcase/taco.webp", backdrop: "#ffffff" },
  { title: "VR map", note: "Concrete hall built for a VR game", thumb: "vr-map", image: "/showcase/vr-map.webp" },
];
