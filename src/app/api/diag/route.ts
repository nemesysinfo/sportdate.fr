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
    const { error, count } = await db.from("preinscriptions").select("*", { count: "exact", head: true });
    resultat = error ? { code: error.code, message: error.message, hint: error.hint } : { ok: true, count };
  } catch (e) {
    resultat = { exception: String(e) };
  }
  return Response.json({ urlDefinie: Boolean(url), urlHote: url.replace(/^https?:\/\//, ""), typeCle, longueurCle: key.length, resultat });
}
