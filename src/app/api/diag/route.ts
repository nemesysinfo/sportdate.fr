// Diagnostic temporaire de la connexion Supabase (ne révèle aucune clé). À supprimer.
import { createClient } from "@supabase/supabase-js";
import { io } from "next/cache";

export async function GET() {
  await io();
  const url = process.env.SUPABASE_URL ?? "";
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";
  const typeCle = !key
    ? "absente"
    : key.startsWith("sb_secret_")
      ? "secret"
      : key.startsWith("sb_publishable_")
        ? "publishable (mauvaise clé)"
        : key.startsWith("eyJ")
          ? "jwt"
          : "format inconnu";
  let resultat: unknown = null;
  try {
    const db = createClient(url, key, { auth: { persistSession: false } });
    const a = await db.from("preinscriptions").select("id").limit(1);
    const b = await db.from("stats_villes").select("ville, total").limit(1);
    resultat = {
      table: a.error ? { status: a.status, code: a.error.code, message: a.error.message, details: a.error.details } : { ok: true },
      vue: b.error ? { status: b.status, code: b.error.code, message: b.error.message } : { ok: true },
    };
  } catch (e) {
    resultat = { exception: String(e) };
  }
  return Response.json({ urlDefinie: Boolean(url), urlHote: url.replace(/^https?:\/\//, ""), typeCle, longueurCle: key.length, resultat });
}
