"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { INTENTIONS, SPORTS } from "@/lib/constants";
import { desinscrire, enregistrer } from "@/lib/store";
import { envoyerConfirmation } from "@/lib/email";
import { cleVille, formatVille } from "@/lib/ville";

export type EtatFormulaire =
  | { statut: "initial" }
  | { statut: "ok"; dejaInscrit: boolean; ville: string; emailEnvoye?: boolean }
  | { statut: "erreur"; message: string; champs?: Record<string, string> };

const schema = z.object({
  email: z.string().trim().toLowerCase().email("Adresse email invalide").max(254),
  prenom: z.string().trim().max(40).optional(),
  ville: z.string().trim().min(2, "Indiquez votre ville").max(80),
  code_postal: z.string().trim().regex(/^(?:\d{5}|2[AB]\d{3})$/i, "Code postal à 5 chiffres"),
  sports: z.array(z.enum(SPORTS)).min(1, "Choisissez au moins un sport").max(8),
  intentions: z.array(z.enum(INTENTIONS.map((i) => i.value) as [string, ...string[]])).min(1, "Choisissez au moins une intention"),
  organisateur: z.boolean(),
  majeur_celibataire: z.literal(true, { message: "Cette déclaration est obligatoire" }),
  consentement: z.literal(true, { message: "Votre accord est nécessaire pour vous inscrire" }),
});

export async function preinscrire(_prev: EtatFormulaire, formData: FormData): Promise<EtatFormulaire> {
  // Champ piège invisible : rempli uniquement par les robots.
  if (formData.get("site_web")) return { statut: "ok", dejaInscrit: false, ville: "" };

  const parsed = schema.safeParse({
    email: formData.get("email"),
    prenom: formData.get("prenom") || undefined,
    ville: formData.get("ville"),
    code_postal: formData.get("code_postal"),
    sports: formData.getAll("sports"),
    intentions: formData.getAll("intentions"),
    organisateur: formData.get("organisateur") === "on",
    majeur_celibataire: formData.get("majeur_celibataire") === "on",
    consentement: formData.get("consentement") === "on",
  });

  if (!parsed.success) {
    const champs: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const cle = String(issue.path[0]);
      champs[cle] ??= issue.message;
    }
    return { statut: "erreur", message: "Merci de corriger les champs indiqués.", champs };
  }

  const d = parsed.data;
  const ville = formatVille(d.ville);
  try {
    const jeton = await enregistrer({
      email: d.email,
      prenom: d.prenom || null,
      ville,
      ville_cle: cleVille(ville),
      code_postal: d.code_postal.toUpperCase(),
      sports: d.sports,
      intentions: d.intentions,
      organisateur: d.organisateur,
      consentement_at: new Date().toISOString(),
    });
    revalidatePath("/");
    const emailEnvoye = jeton ? await envoyerConfirmation({ email: d.email, prenom: d.prenom || null, ville, jeton }) : false;
    return { statut: "ok", dejaInscrit: !jeton, ville, emailEnvoye };
  } catch (e) {
    console.error(e);
    return { statut: "erreur", message: "Une erreur est survenue. Réessayez dans quelques instants." };
  }
}

export type EtatDesinscription = { statut: "initial" | "ok" | "inconnu" | "erreur" };

export async function supprimerPreinscription(_prev: EtatDesinscription, formData: FormData): Promise<EtatDesinscription> {
  try {
    const ok = await desinscrire(String(formData.get("jeton") ?? ""));
    if (ok) revalidatePath("/");
    return { statut: ok ? "ok" : "inconnu" };
  } catch (e) {
    console.error(e);
    return { statut: "erreur" };
  }
}
