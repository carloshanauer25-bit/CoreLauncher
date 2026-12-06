import { catalogProjects, type CatalogProject } from "../data/catalog";

const REGISTRY_URL =
  "https://raw.githubusercontent.com/carloshanauer25-bit/CoreLauncher/main/catalog/index.json";

function isCatalogProject(value: unknown): value is CatalogProject {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return typeof item.id === "string" &&
    typeof item.name === "string" &&
    typeof item.category === "string" &&
    typeof item.summary === "string" &&
    typeof item.description === "string" &&
    typeof item.publisher === "string" &&
    typeof item.repository === "string" &&
    typeof item.license === "string" &&
    Array.isArray(item.platform) &&
    Array.isArray(item.tags);
}

/**
 * Load the community registry hosted in the CoreLauncher repository.
 * The bundled seed catalogue remains available when the network is offline,
 * the registry is unavailable, or its schema cannot be validated.
 */
export async function loadCatalog(): Promise<{ projects: CatalogProject[]; source: "remote" | "bundled" }> {
  try {
    const response = await fetch(REGISTRY_URL, {
      headers: { Accept: "application/json" },
      cache: "no-cache"
    });
    if (!response.ok) throw new Error(`Registry returned HTTP ${response.status}`);
    const payload: unknown = await response.json();
    if (!payload || typeof payload !== "object") throw new Error("Invalid registry payload");
    const data = payload as { schemaVersion?: unknown; projects?: unknown };
    if (data.schemaVersion !== 1 || !Array.isArray(data.projects)) {
      throw new Error("Unsupported registry schema");
    }
    const projects = data.projects.filter(isCatalogProject);
    if (projects.length !== data.projects.length) throw new Error("Registry contains invalid project entries");
    return { projects, source: "remote" };
  } catch {
    return { projects: catalogProjects, source: "bundled" };
  }
}
