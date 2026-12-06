export type CatalogCategory =
  | "desktop-environments"
  | "window-managers"
  | "widgets-bars"
  | "themes-extensions";

export type CatalogProject = {
  id: string;
  name: string;
  category: CatalogCategory;
  summary: string;
  description: string;
  publisher: string;
  repository: string;
  website?: string;
  license: string;
  platform: string[];
  installMethod: string;
  tags: string[];
  featured?: boolean;
};

export const catalogProjects: CatalogProject[] = [
  {
    id: "glazewm",
    name: "GlazeWM",
    category: "window-managers",
    summary: "A tiling window manager for Windows inspired by i3.",
    description: "Keyboard-driven window layouts, multi-monitor support, YAML configuration and optional Zebar integration.",
    publisher: "glzr-io",
    repository: "https://github.com/glzr-io/glazewm",
    website: "https://github.com/glzr-io/glazewm",
    license: "GPL-3.0",
    platform: ["Windows"],
    installMethod: "Official releases and package managers (WinGet, Chocolatey, Scoop). CoreLauncher does not install it yet.",
    tags: ["tiling", "keyboard-driven", "multi-monitor"],
    featured: true
  },
  {
    id: "umbra",
    name: "Umbra",
    category: "desktop-environments",
    summary: "A calm, dark, Mac-inspired desktop shell for Windows.",
    description: "An overlay shell with a dock, top bar, launcher, widgets, terminal and lock screen. It does not replace Explorer or patch system files.",
    publisher: "t0xiclibre-gif",
    repository: "https://github.com/t0xiclibre-gif/umbra",
    license: "MIT",
    platform: ["Windows 10", "Windows 11"],
    installMethod: "Source installation documented upstream. CoreLauncher does not install it yet.",
    tags: ["desktop-shell", "dock", "widgets"],
    featured: true
  }
];

export const catalogCategories: { id: CatalogCategory; label: string }[] = [
  { id: "desktop-environments", label: "Desktop environments" },
  { id: "window-managers", label: "Window managers" },
  { id: "widgets-bars", label: "Widgets & bars" },
  { id: "themes-extensions", label: "Themes & extensions" }
];

export function getCatalogProjects(category: CatalogCategory, search = "") {
  const normalized = search.trim().toLowerCase();
  return catalogProjects.filter((project) => {
    const inCategory = project.category === category;
    const searchable = [
      project.name, project.summary, project.description,
      project.publisher, project.license, ...project.tags
    ].join(" ").toLowerCase();
    return inCategory && (!normalized || searchable.includes(normalized));
  });
}
