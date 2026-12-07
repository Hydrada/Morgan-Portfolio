window.PORTFOLIO_PROJECTS = [
  {
    title: "UtiliFolio (Native C++23 / WinUI 3)",
    slug: "utilifolio",
    category: "Field Software",
    summary:
      "Self-contained offline Windows desktop app rebuilt natively in C++23, WinUI 3, Win2D, and SQLite for municipal water and sewer tie cards — with a hardware-accelerated sketch studio, 23 house presets, local revision history, and 300 DPI LZW TIFF export. Now in active field use while remaining tweaks are tuned on real cards.",
    status: "Active field preview",
    stack: ["C++23", "WinUI 3", "Win2D", "SQLite", "Offline Desktop"],
    source: "https://utilifolio.com/",
    featured: true,
    links: [
      { label: "Product site", href: "https://utilifolio.com/" }
    ]
  },
  {
    title: "HydrantLoop",
    slug: "hydrantloop",
    category: "Field Software",
    summary:
      "Mobile-first field companion for water distribution work, built around practical field workflows, organized documentation, reference access, mapping support, records, and exports.",
    status: "Public product",
    stack: ["Field software", "Mobile-first UX", "Water distribution"],
    source: "https://www.hydrantloop.com/",
    featured: true,
    links: [
      { label: "Public site", href: "https://www.hydrantloop.com/" }
    ]
  },
  {
    title: "Hadalyx",
    slug: "hadalyx",
    category: "AI",
    summary:
      "One-time-purchase local AI for Windows 11 + NVIDIA RTX: private chat, image (Flux/SDXL), and video on your GPU. Bundles from Core to Video with guided installer — no monthly subscription.",
    status: "Public product",
    stack: ["Local AI", "Windows desktop", "NVIDIA GPU", "Installer"],
    source: "https://hadalyx.com",
    featured: true,
    links: [
      { label: "Product site", href: "https://hadalyx.com" }
    ]
  },
  {
    title: "Hydra Video Harness",
    slug: "hydra-video-harness",
    category: "AI",
    summary:
      "Sanitized portfolio snapshot of an Electron desktop app and Jetpack Compose Android companion for AI video job queues through ComfyUI, with cancellation, history, live progress, and an authenticated localhost gateway.",
    status: "Public portfolio repo",
    stack: ["Electron", "Node.js", "ComfyUI", "WebSocket", "Jetpack Compose"],
    source: "https://github.com/Hydrada/Hydra-Video-Harness",
    featured: true,
    links: [
      { label: "GitHub", href: "https://github.com/Hydrada/Hydra-Video-Harness" }
    ]
  },
  {
    title: "UtiliVault",
    slug: "utilivault",
    category: "Field Software",
    summary:
      "Field automation for municipal water utilities: Google Drive intake, OCR/vision-assisted tie-card creation, registry lookup, and printable/digital card pipelines. Public portfolio snapshot with credentials and live customer data removed.",
    status: "Public portfolio repo",
    stack: ["Python", "Flask", "Google Drive API", "OCR", "Automation"],
    source: "https://github.com/Hydrada/UtiliVault-Public",
    featured: true,
    links: [
      { label: "GitHub", href: "https://github.com/Hydrada/UtiliVault-Public" }
    ]
  },
  {
    title: "Realm of Crafts — Game Developer & 3D Asset Pipeline",
    slug: "realm-of-crafts-3d-assets",
    category: "Mods",
    summary:
      "Game developer on the live MMORPG Realm of Crafts: shipped 13 merged production updates covering 100% 3D NPCs (157/157), 100% 3D mobs (73/73), 100% skill pets, 24 sculpted 3D world packs (277 models), Coin Purse, bank loadout previews, HUD overhaul, GPU FPS optimization, and an experimental D3D12 native client (144 FPS / 99 MiB).",
    status: "Game developer · Live",
    stack: ["Blender Python", "Three.js", "glTF / Meshopt", "D3D12", "Playwright QA"],
    source: "https://barebones-woodlands.brandondawson101.workers.dev/",
    featured: true,
    links: [
      { label: "Live game", href: "https://barebones-woodlands.brandondawson101.workers.dev/" }
    ]
  },
  {
    title: "Oakshield — Unreal Engine 5.7 C++ Front End",
    slug: "oakshield",
    category: "Mods",
    summary:
      "Independent, MIT-licensed Unreal Engine 5.7 C++ front end for Fable 2: Return to Albion (ships zero game assets or binaries). Features custom .bnk/.mdl/.tex/.ehf/.water decoders, native Gameface .bgf HUD rendering in UE Slate, 48 kHz XAudio2 audio, PC-first KBM prompts, read-only .f2mod Lua host, and static-entity instancing + parallel skinning delivering a 4.7× speedup (21 → 100+ FPS, 0 hitches).",
    status: "Open-source · MIT",
    stack: ["Unreal Engine 5.7", "C++", "Slate / D3D12", "Custom Decoders", "Performance"],
    source: "https://github.com/Hydrada/Oakshield",
    featured: true,
    links: [
      { label: "GitHub", href: "https://github.com/Hydrada/Oakshield" }
    ]
  },
  {
    title: "HydrantLoop Field Calculators",
    slug: "hydrantloop-field-calculators",
    category: "Field Software",
    summary:
      "Field calculation workflows that help crews organize common water-distribution checks while keeping final procedures tied to approved local standards and field verification.",
    status: "Public case study",
    stack: ["Calculators", "Hydrant flow", "Main volume"],
    source: "https://www.hydrantloop.com/#features",
    links: [{ label: "Feature walkthrough", href: "https://www.hydrantloop.com/#features" }]
  },
  {
    title: "HydrantLoop Field Records and Reports",
    slug: "hydrantloop-field-records-reports",
    category: "Field Software",
    summary:
      "Field log, report, export, sharing, print, and backup workflows for organizing saved field activity, inspection notes, locations, photos, and daily reporting records.",
    status: "Public case study",
    stack: ["Field logs", "Reports", "Export workflows"],
    source: "https://www.hydrantloop.com/#features",
    links: [{ label: "Feature walkthrough", href: "https://www.hydrantloop.com/#features" }]
  },
  {
    title: "HydrantLoop Tie Card and Document Scanner",
    slug: "hydrantloop-tie-card-document-scanner",
    category: "Field Software",
    summary:
      "Camera-first document workflow for turning physical field paperwork into clean digital packages that can be shared, downloaded, emailed, or prepared for office systems.",
    status: "Public case study",
    stack: ["Document scanning", "PDF workflow", "Field paperwork"],
    source: "https://www.hydrantloop.com/#features",
    links: [{ label: "Feature walkthrough", href: "https://www.hydrantloop.com/#features" }]
  },
  {
    title: "HydrantLoop Reference Library",
    slug: "hydrantloop-reference-library",
    category: "Field Software",
    summary:
      "Searchable reference surface for field-related manufacturer and repair information while preserving verification against current source documents.",
    status: "Public case study",
    stack: ["Reference library", "Search", "Manufacturer data"],
    source: "https://www.hydrantloop.com/#features",
    links: [{ label: "Public site", href: "https://www.hydrantloop.com/" }]
  },
  {
    title: "HydrantLoop GPS and Field Map",
    slug: "hydrantloop-gps-field-map",
    category: "Field Software",
    summary:
      "Phone-friendly map surface for location checks, GPS follow mode, manually staged points, and saved field record positioning without replacing official GIS records.",
    status: "Public case study",
    stack: ["GPS", "Field map", "Records"],
    source: "https://www.hydrantloop.com/#features",
    links: [{ label: "Feature walkthrough", href: "https://www.hydrantloop.com/#features" }]
  },
  {
    title: "Hydrant Flushing Program Workbook",
    slug: "hydrant-flushing-program-workbook",
    category: "Spreadsheet Tools",
    summary:
      "A macro-enabled Excel workbook for organizing hydrant flushing program work, preserving field entries, supporting location updates, and keeping operational review in a familiar spreadsheet format.",
    status: "Public demo template",
    stack: ["Excel", "VBA", "Field operations"],
    source: "https://github.com/Hydrada/Hydrant-Flushing-Workbook",
    links: [
      { label: "GitHub", href: "https://github.com/Hydrada/Hydrant-Flushing-Workbook" }
    ]
  },
  {
    title: "Mosaic Files",
    slug: "mosaic-files",
    category: "Infrastructure",
    summary:
      ".NET 8 / WinUI 3 Windows file manager with fast search (Everything IPC), WSL and Docker browsing, shell icons/thumbnails, and unit tests. Public portfolio snapshot.",
    status: "Public portfolio repo",
    stack: [".NET 8", "WinUI 3", "Windows App SDK", "xUnit"],
    source: "https://github.com/Hydrada/Mosaic-Files",
    featured: true,
    links: [
      { label: "GitHub", href: "https://github.com/Hydrada/Mosaic-Files" }
    ]
  },
  {
    title: "Hydra Hytale Mods",
    slug: "hydra-hytale-mods",
    category: "Mods",
    summary:
      "A CurseForge-ready Hytale mod collection built around storm-themed gear, progression, boss encounters, utility validation, and smoother gameplay experiments.",
    status: "Packaged for release",
    stack: ["Hytale", "CurseForge-ready", "Game design"],
    source: "",
    featured: true,
    links: []
  },
  {
    title: "Hydra ThunderBow",
    slug: "hydra-thunderbow",
    category: "Mods",
    summary:
      "A storm-inspired ranged weapon mod that gives players a lightning-themed bow option for distance combat and fits into the broader Hydra storm collection.",
    status: "Packaged",
    stack: ["Hytale", "Weapon mod", "Storm theme"],
    source: "",
    links: []
  },
  {
    title: "Hydra StormHammer",
    slug: "hydra-stormhammer",
    category: "Mods",
    summary:
      "A lightning-themed hammer weapon focused on heavy, direct combat and designed to pair naturally with the Hydra storm armor and expansion mods.",
    status: "Packaged",
    stack: ["Hytale", "Weapon mod", "Combat design"],
    source: "",
    links: []
  },
  {
    title: "Hydra StormArmor",
    slug: "hydra-stormarmor",
    category: "Mods",
    summary:
      "A storm-inspired armor set that gives players a stronger elemental identity and supports the wider lightning-powered Hydra mod style.",
    status: "Packaged",
    stack: ["Hytale", "Armor mod", "Player identity"],
    source: "",
    links: []
  },
  {
    title: "Hydra StormBosses",
    slug: "hydra-stormbosses",
    category: "Mods",
    summary:
      "Boss-focused storm content for tougher encounters, stronger enemies, themed fights, and more memorable progression goals.",
    status: "Packaged",
    stack: ["Hytale", "Boss encounters", "Progression"],
    source: "",
    links: []
  },
  {
    title: "Hydra StormExpansion",
    slug: "hydra-stormexpansion",
    category: "Mods",
    summary:
      "An expansion layer for the Hydra storm collection, adding more themed gameplay content for players who want broader progression and variety.",
    status: "Packaged",
    stack: ["Hytale", "Expansion", "Gameplay content"],
    source: "",
    links: []
  },
  {
    title: "Hydra StormUpgrades",
    slug: "hydra-stormupgrades",
    category: "Mods",
    summary:
      "Upgrade-focused storm content that supports stronger progression paths and gives players a clearer sense of advancement across the mod set.",
    status: "Packaged",
    stack: ["Hytale", "Upgrades", "Progression"],
    source: "",
    links: []
  },
  {
    title: "Hydra StormPack",
    slug: "hydra-stormpack",
    category: "Mods",
    summary:
      "A bundled storm-themed content pack that brings the Hydra style together in one easier-to-install package for installation, validation, and server setup.",
    status: "Packaged",
    stack: ["Hytale", "Content pack", "Server setup"],
    source: "",
    links: []
  },
  {
    title: "Hydra InfiniteStamina",
    slug: "hydra-infinitestamina",
    category: "Mods",
    summary:
      "A lightweight gameplay mod that removes stamina downtime for smoother exploration, creative play, combat validation, and faster server movement.",
    status: "Packaged",
    stack: ["Hytale", "Gameplay utility", "Movement"],
    source: "",
    links: []
  },
  {
    title: "Hydra TestDrops",
    slug: "hydra-testdrops",
    category: "Mods",
    summary:
      "A small utility-style mod for predictable drop behavior during development, loot validation, packaging checks, and server review.",
    status: "Packaged",
    stack: ["Hytale", "Utility mod", "Loot testing"],
    source: "",
    links: []
  },
  {
    title: "Local AI Model Setup",
    slug: "local-ai-model-setup",
    category: "AI",
    summary:
      "A local Ollama and model configuration workspace for experimenting with private AI workflows, machine-local assistance, and automation around project work.",
    status: "In progress",
    stack: ["Ollama", "Local models", "Automation"],
    source: "",
    links: []
  },
  {
    title: "Obsidian Hydra Vault",
    slug: "obsidian-hydra-vault",
    category: "Knowledge",
    summary:
      "Exploration of an Obsidian vault as a structured operating system for project notes, assistant context, references, and repeatable knowledge workflows.",
    status: "Prototype",
    stack: ["Obsidian", "Knowledge base", "Workflow design"],
    source: "",
    links: []
  },
  {
    title: "Hydra Local Server",
    slug: "hydra-local-server",
    category: "Infrastructure",
    summary:
      "A local server environment intended to support personal tools, experiments, machine-hosted services, and future integrations around the broader Hydra workspace.",
    status: "In progress",
    stack: ["Local server", "Dev environment", "Systems"],
    source: "",
    links: []
  },
  {
    title: "Project Visibility Cleanup",
    slug: "project-visibility-cleanup",
    category: "Infrastructure",
    summary:
      "A project organization and recovery effort focused on making work easier to find, understand, and present across local folders and generated outputs.",
    status: "Review",
    stack: ["Project ops", "File organization", "Documentation"],
    source: "",
    links: []
  }
];
