import "server-only";
import { promises as fs } from "fs";
import path from "path";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { MIN_AFFICHAGE_VILLE } from "./constants";

export type Preinscription = {
  email: string;
  prenom: string | null;
  ville: string;
  ville_cle: string;
  code_postal: string;
  sports: string[];
  intentions: string[];
  organisateur: boolean;
  consentement_at: string;
};

export type StatVille = { ville: string; total: number };

let client: SupabaseClient | null | undefined;
function supabase(): SupabaseClient | null {
  if (client !== undefined) return client;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  client = url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;
  return client;
}

// Stockage local de secours (développement uniquement, sans Supabase configuré).
const FICHIER_LOCAL = path.join(process.cwd(), ".data", "preinscriptions.json");
async function lireLocal(): Promise<Preinscription[]> {
  try {
    return JSON.parse(await fs.readFile(FICHIER_LOCAL, "utf8"));
  } catch {
    return [];
  }
}

/** Enregistre une préinscription. Renvoie false si l'email était déjà inscrit. */
export async function enregistrer(p: Preinscription): Promise<boolean> {
  const db = supabase();
  if (db) {
    const { error } = await db.from("preinscriptions").insert(p);
    if (!error) return true;
    if (error.code === "23505") return false; // email déjà présent
    throw new Error(`Supabase insert: ${error.code} ${error.message}`);
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error("SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY sont requis en production.");
  }
  const toutes = await lireLocal();
  if (toutes.some((x) => x.email === p.email)) return false;
  toutes.push(p);
  await fs.mkdir(path.dirname(FICHIER_LOCAL), { recursive: true });
  await fs.writeFile(FICHIER_LOCAL, JSON.stringify(toutes, null, 2));
  return true;
}

/** Nombre de préinscrits par ville (villes sous le seuil d'anonymat exclues). */
export async function statsVilles(): Promise<{ villes: StatVille[]; total: number }> {
  const db = supabase();
  if (db) {
    const [{ data, error }, { count }] = await Promise.all([
      db.from("stats_villes").select("ville, total").gte("total", MIN_AFFICHAGE_VILLE).order("total", { ascending: false }).limit(12),
      db.from("preinscriptions").select("*", { count: "exact", head: true }),
    ]);
    if (error) throw new Error(`Supabase stats: ${error.code} ${error.message} ${error.hint ?? ""}`);
    return { villes: (data ?? []) as StatVille[], total: count ?? 0 };
  }
  const toutes = await lireLocal();
  const parCle = new Map<string, StatVille>();
  for (const p of toutes) {
    const s = parCle.get(p.ville_cle) ?? { ville: p.ville, total: 0 };
    s.total += 1;
    parCle.set(p.ville_cle, s);
  }
  const villes = [...parCle.values()]
    .filter((v) => v.total >= MIN_AFFICHAGE_VILLE)
    .sort((a, b) => b.total - a.total)
    .slice(0, 12);
  return { villes, total: toutes.length };
}
