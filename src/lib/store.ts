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

type Enregistree = Preinscription & { jeton: string; confirme_at: string | null };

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
async function lireLocal(): Promise<Enregistree[]> {
  try {
    return JSON.parse(await fs.readFile(FICHIER_LOCAL, "utf8"));
  } catch {
    return [];
  }
}

async function ecrireLocal(toutes: Enregistree[]) {
  await fs.mkdir(path.dirname(FICHIER_LOCAL), { recursive: true });
  await fs.writeFile(FICHIER_LOCAL, JSON.stringify(toutes, null, 2));
}

function exigerSupabaseEnProduction() {
  if (process.env.NODE_ENV === "production") {
    throw new Error("SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY sont requis en production.");
  }
}

/**
 * Enregistre une préinscription.
 * Renvoie le jeton personnel (lien de confirmation et de désinscription),
 * ou null si l'email était déjà inscrit.
 */
export async function enregistrer(p: Preinscription): Promise<string | null> {
  const db = supabase();
  if (db) {
    const { data, error } = await db.from("preinscriptions").insert(p).select("jeton").single();
    if (!error) return (data as { jeton: string }).jeton;
    if (error.code === "23505") return null; // email déjà présent
    throw new Error(`Supabase insert: ${error.code} ${error.message}`);
  }
  exigerSupabaseEnProduction();
  const toutes = await lireLocal();
  if (toutes.some((x) => x.email === p.email)) return null;
  const jeton = crypto.randomUUID();
  toutes.push({ ...p, jeton, confirme_at: null });
  await ecrireLocal(toutes);
  return jeton;
}

const JETON = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Confirme l'adresse email liée au jeton. Renvoie la ville, ou null si le jeton est inconnu. */
export async function confirmer(jeton: string): Promise<string | null> {
  if (!JETON.test(jeton)) return null;
  const db = supabase();
  if (db) {
    const { data, error } = await db
      .from("preinscriptions")
      .select("id, ville, confirme_at")
      .eq("jeton", jeton)
      .maybeSingle();
    if (error) throw new Error(`Supabase confirmer: ${error.code} ${error.message}`);
    if (!data) return null;
    if (!data.confirme_at) {
      const maj = await db.from("preinscriptions").update({ confirme_at: new Date().toISOString() }).eq("id", data.id);
      if (maj.error) throw new Error(`Supabase confirmer: ${maj.error.code} ${maj.error.message}`);
    }
    return data.ville as string;
  }
  exigerSupabaseEnProduction();
  const toutes = await lireLocal();
  const p = toutes.find((x) => x.jeton === jeton);
  if (!p) return null;
  p.confirme_at ??= new Date().toISOString();
  await ecrireLocal(toutes);
  return p.ville;
}

/** Supprime définitivement la préinscription liée au jeton. Renvoie false si le jeton est inconnu. */
export async function desinscrire(jeton: string): Promise<boolean> {
  if (!JETON.test(jeton)) return false;
  const db = supabase();
  if (db) {
    const { data, error } = await db.from("preinscriptions").delete().eq("jeton", jeton).select("id");
    if (error) throw new Error(`Supabase désinscrire: ${error.code} ${error.message}`);
    return (data ?? []).length > 0;
  }
  exigerSupabaseEnProduction();
  const toutes = await lireLocal();
  const restantes = toutes.filter((x) => x.jeton !== jeton);
  await ecrireLocal(restantes);
  return restantes.length < toutes.length;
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
