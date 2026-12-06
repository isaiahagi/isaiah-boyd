// All page content lives here. Edit this file to update the site.

export const site = {
  name: "Isaiah Boyd",
  url: "https://isaiahboyd.xyz",
  email: "contact@isaiahboyd.xyz",
  title: "Independent AI Researcher, AI Engineer & Full-Stack Developer",
  description:
    "Isaiah Boyd is an independent AI researcher, AI engineer and full-stack developer working on efficient language model inference, machine learning systems and open-source AI.",
};

export const links = {
  github: "https://github.com/isaiahagi",
  x: "https://x.com/IsaiahSrc",
  discord: "https://discord.com/users/1313630076809510975",
};

export const about = [
  "I am an independent AI researcher, full-stack developer, and student exploring efficient language model inference, machine learning systems, and open-source AI.",
  "My current research focuses on improving the computational and memory efficiency of large language models on consumer-grade CPUs. My research interests include model optimization, inference acceleration, quantization, and agentic systems.",
  "Beyond AI research, I develop software across various domains, including web applications, WebGL experiences, desktop applications, game development, and open-source tools.",
];

export const interests = [
  "Efficient Language Model Inference",
  "Machine Learning Systems",
  "Model Quantization & Optimization",
  "Agentic Systems",
  "Speech Synthesis",
  "Computational & Memory Efficiency",
];

export type Paper = {
  title: string;
  file: string;
  summary: string;
  /** A page on this site, when the paper is also published here. */
  page?: string;
};

/** Technical reports from the `cpu` project, in isaiahagi/cpu/papers. Self-published, not peer reviewed. */
export const paperInfo = {
  note: "Self-published technical reports from the cpu project (CC BY 4.0). They have not been peer reviewed.",
  date: "December 2026",
  repo: "isaiahagi/cpu",
};

export const papers: Paper[] = [
  {
    title: "Why Small AI Models Are Slow on Ordinary CPUs: A Memory Bandwidth Study",
    file: "01-memory-bandwidth-limits.md",
    page: "/research",
    summary:
      "Derives a memory-bandwidth ceiling on token generation speed and measures it on a Ryzen 7 5700G with DDR4-3200: about 38 to 42 GB/s of read bandwidth at two to three threads. For dense 2 to 4 GB models this caps decoding at roughly 10 to 20 tokens per second. Reviews four published routes around the limit (fewer bits per weight, sparse activation, speculative decoding and weight skipping) and states one untested hypothesis about combining speculation with sparsity.",
  },
  {
    title: "Speed, Memory Use, and Accuracy of Eight Small Language Models on a Ryzen 7 5700G",
    file: "02-eight-model-benchmark.md",
    summary:
      "Benchmarks eight small models (0.5 to 2.7 GB) with llama.cpp on one CPU, without a GPU. SmallThinker-4B-A0.6B, a mixture-of-experts model, reached about 61 tokens per second at an empty context, 4 to 5 times faster than the dense 3 to 4B models. Ternary models ran about twice as fast as same-shaped 4-bit models while using a smaller share of the measured bandwidth. All models slowed with 2048 tokens of context. Accuracy samples are small (30 questions per test), so only large differences are interpretable.",
  },
  {
    title: "Where Does the Time Go When a Language Model Reads a Long Context? Per-Operation Timing on a CPU",
    file: "03-context-slowdown-profiling.md",
    summary:
      "Profiles why decoding slows as context grows, using a per-operation timer added to a build of llama.cpp that was first checked against the official build. With default settings, 86 to 99 percent of the added time in the three models profiled was in flash attention, which read memory at 7 to 9 GB/s against 36 to 38 GB/s for weight multiplications. Disabling it raised SmallThinker from 17.9 to 25.6 tokens per second at 8192 tokens of context; the result at 2048 tokens was inconclusive, and at an empty context it was slower.",
  },
];

export type Project = {
  name: string;
  repo: string;
  description: string;
  status: string;
  language: string;
  /** Snapshot of the GitHub counts on 6 December 2026, shown until the live numbers load. */
  stars: number;
  forks: number;
};

export const projects: Project[] = [
  {
    name: "cpu",
    repo: "isaiahagi/cpu",
    description:
      "Independent research into high-performance, CPU-only language model inference on consumer processors. Investigates memory bandwidth, sparse activation, mixture-of-experts architectures, ternary weights, CPU kernels and speculative decoding.",
    status:
      "Ongoing. Baseline measurements and profiling are written up in the three technical reports above. Preliminary peak decoding on the test machine is about 61 tokens per second with existing models and unmodified llama.cpp; original optimizations are planned, not yet built.",
    language: "Python",
    stars: 1,
    forks: 0,
  },
  {
    name: "OpenSpeech",
    repo: "isaiahagi/openspeech",
    description:
      "An open-source text-to-speech system that can be trained and run on an ordinary CPU. Its acoustic model, Monsoon v1, is a compact FastSpeech 2-inspired network trained from scratch and paired with a HiFi-GAN vocoder. Single voice, American English.",
    status:
      "Experimental; no trained weights are released yet. On 36 development prompts its automated word error rate (2.3%) is comparable to Kokoro-82M (2.6%) at under half the peak RAM. Blind listening tests have not been run.",
    language: "Python",
    stars: 3,
    forks: 0,
  },
  {
    name: "remember",
    repo: "isaiahagi/remember",
    description:
      "A lightweight, offline memory engine that gives local LLMs and agents persistent memory across sessions and models. Stores memories in a single SQLite file with full-text search and optional vector search, and exposes an OpenAI-compatible proxy for Ollama, LM Studio and llama.cpp, a CLI, a REST API and an MCP server.",
    status: "Early release, under active development.",
    language: "Python",
    stars: 0,
    forks: 0,
  },
  {
    name: "roblox-ai",
    repo: "isaiahagi/roblox-ai",
    description:
      "A curated collection of more than 12,000 Roblox UI references for AI coding assistants such as Claude Code and Codex, to study as design inspiration.",
    status: "Released and maintained.",
    language: "Python",
    stars: 333,
    forks: 61,
  },
];

export type Tool = {
  name: string;
  repo: string;
  description: string;
  href?: string;
  hrefLabel?: string;
  stars: number;
  forks: number;
};

export const tools: Tool[] = [
  {
    name: "whiplash",
    repo: "isaiahagi/whiplash",
    description:
      "whiplash-1:flash, an unmodified 8-bit GGUF build of Stability AI's Stable Audio 3 Small for sound-effect generation, with a browser-based tester.",
    href: "https://sfx.isaiahboyd.xyz",
    hrefLabel: "sound tester",
    stars: 0,
    forks: 0,
  },
  {
    name: "peak-rust",
    repo: "isaiahagi/peak-rust",
    description: "A lightweight UI component library for Rust, for native interfaces with minimal memory overhead.",
    stars: 0,
    forks: 0,
  },
  {
    name: "roblox-ui-skill",
    repo: "isaiahagi/roblox-ui-skill",
    description: "An agent skill for Claude Code and Codex that guides the design of modern Roblox game interfaces.",
    stars: 6,
    forks: 1,
  },
  {
    name: "Gorilla-PM-Skill",
    repo: "isaiahagi/Gorilla-PM-Skill",
    description:
      "A Claude skill and pipeline for cartoon low-poly gorilla VR player models: sculpted, rigged, weight-painted and textured with a headless Blender workflow.",
    stars: 0,
    forks: 0,
  },
  {
    name: "cartoon-3d-model",
    repo: "isaiahagi/cartoon-3d-model",
    description: "A Claude skill for making cartoon-style, game-ready 3D models with scripted Blender.",
    stars: 0,
    forks: 0,
  },
];

export const experience = [
  {
    org: "Courtwork",
    role: "Founder and 3D Artist",
    when: "2026 to present",
    href: "https://www.meta.com/en-gb/experiences/courtwork-vr/1432852949919646/",
    linkLabel: "Meta Store page",
  },
  {
    org: "Dusk Bot",
    role: "Contributor",
    when: "",
    href: "https://dusk.bot/",
    linkLabel: "dusk.bot",
  },
];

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
