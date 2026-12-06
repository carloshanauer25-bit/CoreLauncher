import { useEffect, useState } from "react";
import { catalogProjects, type CatalogCategory } from "./data/catalog";
import { loadCatalog } from "./lib/catalog-service";
import {
  AppWindow, Blocks, ChevronDown, ChevronRight, CircleHelp, Command, ExternalLink,
  Compass, FolderOpen, Github, Grid2X2, HardDrive, LayoutDashboard,
  LockKeyhole, Monitor, Package, Palette, Search, Settings, ShieldCheck,
  Sparkles, Store, Terminal, WandSparkles, Zap
} from "lucide-react";

type Section = {
  id: string; label: string; group: string; icon: typeof LayoutDashboard;
  description: string; status: string;
};

const sections: Section[] = [
  { id: "overview", label: "Overview", group: "Workspace", icon: LayoutDashboard, description: "Your desktop ecosystem, in one place.", status: "Home" },
  { id: "environments", label: "Desktop environments", group: "Explore", icon: Monitor, description: "Discover complete desktop experiences built by the community.", status: "Catalogue preview" },
  { id: "windows", label: "Window managers", group: "Explore", icon: AppWindow, description: "Find a window workflow that feels right.", status: "Catalogue preview" },
  { id: "widgets", label: "Widgets & bars", group: "Explore", icon: Blocks, description: "Make your desktop useful, expressive and yours.", status: "Catalogue preview" },
  { id: "themes", label: "Themes & extensions", group: "Explore", icon: Palette, description: "Small details. A completely different desktop.", status: "Catalogue preview" },
  { id: "apps", label: "App center", group: "Tools", icon: Store, description: "A future home for apps and package integrations.", status: "Coming soon" },
  { id: "privacy", label: "Privacy & performance", group: "Tools", icon: ShieldCheck, description: "Understand and manage Windows settings with transparency.", status: "Coming soon" },
  { id: "creator", label: "Creator toolkit", group: "Community", icon: WandSparkles, description: "Prepare and publish your own desktop creations.", status: "Coming soon" },
  { id: "developer", label: "Developer hub", group: "Community", icon: Terminal, description: "Resources and tools for desktop creators.", status: "Coming soon" },
  { id: "settings", label: "Settings", group: "System", icon: Settings, description: "Configure CoreLauncher.", status: "Local preview" }
];

const featured = [
  { title: "Desktop environments", subtitle: "Complete desktop experiences", icon: Monitor, color: "violet", tag: "Explore" },
  { title: "Window managers", subtitle: "Take control of your windows", icon: Grid2X2, color: "blue", tag: "Explore" },
  { title: "Widgets & bars", subtitle: "Useful tools for your workspace", icon: Blocks, color: "orange", tag: "Explore" }
];

function App() {
  const [active, setActive] = useState("overview");
  const [query, setQuery] = useState("");
  const [catalog, setCatalog] = useState(catalogProjects);
  const [catalogSource, setCatalogSource] = useState<"remote" | "bundled">("bundled");
  const [collapsed, setCollapsed] = useState<string[]>([]);

  useEffect(() => {
    let active = true;
    loadCatalog().then((result) => {
      if (!active) return;
      setCatalog(result.projects);
      setCatalogSource(result.source);
    });
    return () => { active = false; };
  }, []);
  const current = sections.find((item) => item.id === active) ?? sections[0];
  const catalogCategory: CatalogCategory | null =
    active === "environments" ? "desktop-environments" :
    active === "windows" ? "window-managers" :
    active === "widgets" ? "widgets-bars" :
    active === "themes" ? "themes-extensions" : null;
  const catalogItems = catalogCategory ? catalog.filter((project) => project.category === catalogCategory) : [];
  const filtered = sections.filter((item) => item.label.toLowerCase().includes(query.toLowerCase()));

  const toggleGroup = (group: string) => setCollapsed((old) =>
    old.includes(group) ? old.filter((item) => item !== group) : [...old, group]
  );

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><Command size={19} strokeWidth={2.4} /></div>
          <div><strong>CoreLauncher</strong><span>DESKTOP ECOSYSTEM</span></div>
        </div>
        <div className="workspace-pill"><div className="workspace-avatar">C</div><span>My workspace</span><ChevronDown size={14} /></div>
        <div className="side-search"><Search size={15} /><input aria-label="Search sections" placeholder="Quick find..." value={query} onChange={(e) => setQuery(e.target.value)} /><kbd>⌘ K</kbd></div>
        <nav className="navigation">
          {["Workspace", "Explore", "Tools", "Community", "System"].map((group) => {
            const items = filtered.filter((item) => item.group === group);
            if (!items.length) return null;
            return <div className="nav-group" key={group}>
              <button className="nav-heading" onClick={() => toggleGroup(group)}>{group}<ChevronDown size={13} className={collapsed.includes(group) ? "rotated" : ""} /></button>
              {!collapsed.includes(group) && items.map((item) => {
                const Icon = item.icon;
                return <button key={item.id} className={`nav-item ${active === item.id ? "active" : ""}`} onClick={() => setActive(item.id)}>
                  <Icon size={17} strokeWidth={1.8} /><span>{item.label}</span>{active === item.id && <span className="active-dot" />}
                </button>;
              })}
            </div>;
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="community-card"><div className="community-icon"><Github size={16} /></div><div><strong>Built by the community</strong><span>Open source, always.</span></div><ChevronRight size={15} /></div>
          <div className="profile"><div className="profile-avatar">CH</div><div className="profile-copy"><strong>Local profile</strong><span>Personal workspace</span></div><Settings size={16} /></div>
        </div>
      </aside>

      <main className="main-panel">
        <header className="topbar"><div className="breadcrumbs"><span>Workspace</span><ChevronRight size={14} /><strong>{current.label}</strong></div><div className="top-actions"><span className="version-pill"><span /> Preview build</span><button className="icon-button" aria-label="Help"><CircleHelp size={18} /></button><button className="icon-button" aria-label="Settings" onClick={() => setActive("settings")}><Settings size={18} /></button></div></header>
        <div className="page-content">
          {active === "overview" ? <>
            <div className="welcome-row"><div><div className="eyebrow"><Sparkles size={14} /> YOUR DESKTOP, YOUR RULES</div><h1>Make Windows <span>yours.</span></h1><p className="page-lead">Discover, customize and build the desktop experience you actually want.</p></div><div className="hero-orb"><div className="orb-inner"><Command size={38} /></div><span className="orb-dot dot-one" /><span className="orb-dot dot-two" /><span className="orb-dot dot-three" /></div></div>
            <div className="hero-banner"><div className="banner-copy"><div className="banner-label"><Zap size={13} /> THE OPEN DESKTOP ECOSYSTEM</div><h2>One place for your<br />entire desktop.</h2><p>Explore community-made environments, tools and ideas — all in one unified hub.</p><button className="primary-button" onClick={() => setActive("environments")}>Explore the ecosystem <ChevronRight size={16} /></button></div><div className="banner-art"><div className="art-window"><div className="art-top"><i /><i /><i /></div><div className="art-body"><div className="art-sidebar" /><div className="art-content"><b /><b /><b /></div></div></div><div className="art-tile tile-a"><Monitor size={20} /></div><div className="art-tile tile-b"><Blocks size={19} /></div><div className="art-tile tile-c"><Palette size={19} /></div></div></div>
            <div className="section-heading"><div><h2>Explore the ecosystem</h2><p>Start with the building blocks of your desktop.</p></div><button className="text-button" onClick={() => setActive("environments")}>View all <ChevronRight size={15} /></button></div>
            <div className="feature-grid">{featured.map((item) => { const Icon = item.icon; const id = item.title.startsWith("Desktop") ? "environments" : item.title.startsWith("Window") ? "windows" : "widgets"; return <button className="feature-card" key={item.title} onClick={() => setActive(id)}><div className={`feature-icon ${item.color}`}><Icon size={21} /></div><span className="card-tag">{item.tag}</span><h3>{item.title}</h3><p>{item.subtitle}</p><div className="card-arrow"><ChevronRight size={17} /></div></button>; })}</div>
            <div className="bottom-grid"><div className="info-card"><div className="info-icon"><ShieldCheck size={19} /></div><div><h3>Designed with trust in mind</h3><p>CoreLauncher aims to make every system change understandable, permission-based and reversible.</p></div><span className="learn-link">Our principles <ChevronRight size={14} /></span></div><div className="info-card compact"><div className="info-icon muted"><Compass size={19} /></div><div><h3>Made for creators, too</h3><p>A home for independent desktop developers and their work.</p></div></div></div>
          </> : <>
            <div className="page-title-row"><div><div className="eyebrow">CORELAUNCHER / {current.group.toUpperCase()}</div><h1>{current.label}</h1><p className="page-lead">{current.description}</p></div><span className="status-chip">{current.status}</span></div>
            {active === "settings" ? <div className="settings-panel"><div className="settings-row"><div className="settings-symbol"><HardDrive size={19} /></div><div><strong>Application</strong><span>CoreLauncher desktop preview</span></div><span className="setting-value">v0.1.0</span></div><div className="settings-row"><div className="settings-symbol"><LockKeyhole size={19} /></div><div><strong>System access</strong><span>No system changes are performed in this preview.</span></div><span className="setting-value safe">Protected</span></div><div className="settings-row"><div className="settings-symbol"><Package size={19} /></div><div><strong>Package integrations</strong><span>WinGet, Scoop and Chocolatey adapters are not connected yet.</span></div><span className="setting-value">Not connected</span></div></div> : catalogCategory ? <><div className="catalog-source-note"><span className={catalogSource === "remote" ? "source-dot online" : "source-dot"} />{catalogSource === "remote" ? "Community registry · live from GitHub" : "Bundled catalogue · offline fallback"}</div><div className="catalog-grid">
              {catalogItems.length ? catalogItems.map((project) => <article className="catalog-card" key={project.id}>
                <div className="catalog-card-top"><span className="catalog-category">{project.category.replaceAll("-", " ")}</span><span className="catalog-license">{project.license}</span></div>
                <h2>{project.name}</h2><p className="catalog-summary">{project.summary}</p><p className="catalog-description">{project.description}</p>
                <div className="catalog-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <div className="catalog-meta"><span>By <strong>{project.publisher}</strong></span><span>{project.platform.join(" · ")}</span></div>
                <div className="catalog-install-note">{project.installMethod}</div>
                <a className="catalog-link" href={project.repository} target="_blank" rel="noreferrer">View official project <ExternalLink size={14} /></a>
              </article>) : <div className="catalog-empty"><h2>No projects listed here yet</h2><p>The catalogue is ready for more verified community submissions.</p></div>}
            </div></> : <div className="empty-state"><div className="empty-illustration"><FolderOpen size={31} /></div><h2>{active === "environments" || active === "windows" || active === "widgets" || active === "themes" ? "The community catalogue is next." : "This area is being built."}</h2><p>{active === "environments" || active === "windows" || active === "widgets" || active === "themes" ? "This section is ready for catalogue integration. No placeholder downloads or unverified packages are shown." : "The navigation and page foundation are in place. This feature will be added in a future milestone."}</p><div className="empty-actions"><button className="primary-button" onClick={() => setActive("overview")}>Back to overview <ChevronRight size={16} /></button><span><ShieldCheck size={14} /> No scripts run. No system settings changed.</span></div></div>}
          </>}
          <footer className="footer"><span>CoreLauncher <b>·</b> Open desktop, open possibilities.</span><span>Early preview <b>·</b> Built for Windows</span></footer>
        </div>
      </main>
    </div>
  );
}

export default App;