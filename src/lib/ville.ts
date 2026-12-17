/** Clé de regroupement d'une ville : minuscules, sans accents, tirets et espaces unifiés. */
export function cleVille(ville: string): string {
  return ville
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/^(st|ste)[\s-]/, (m) => (m.startsWith("ste") ? "sainte-" : "saint-"))
    .replace(/[\s'’-]+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/^-+|-+$/g, "");
}

/** Mise en forme d'affichage : « saint-etienne » -> « Saint-Etienne ». */
export function formatVille(ville: string): string {
  return ville
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase()
    .replace(/(^|[\s-])(\p{L})/gu, (_, sep: string, c: string) => sep + c.toUpperCase());
}
