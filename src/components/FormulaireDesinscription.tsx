"use client";

import { useActionState } from "react";
import { supprimerPreinscription, type EtatDesinscription } from "@/app/actions";

const initial: EtatDesinscription = { statut: "initial" };

export default function FormulaireDesinscription({ jeton }: { jeton: string }) {
  const [etat, action, enCours] = useActionState(supprimerPreinscription, initial);

  if (etat.statut === "ok") {
    return <p className="mt-6 text-lg" role="status">C&apos;est fait : vos données ont été supprimées. À bientôt peut-être !</p>;
  }
  if (etat.statut === "inconnu") {
    return <p className="mt-6 text-lg" role="status">Ce lien n&apos;est plus valable : ces données ont déjà été supprimées.</p>;
  }
  return (
    <form action={action} className="mt-6">
      <p className="text-marine/80">Vos données de préinscription seront définitivement effacées. Vous ne serez pas prévenu(e) de l&apos;ouverture dans votre ville.</p>
      {etat.statut === "erreur" && <p className="mt-4 font-semibold text-rouge" role="alert">Une erreur est survenue. Réessayez dans quelques instants.</p>}
      <input type="hidden" name="jeton" value={jeton} />
      <button type="submit" disabled={enCours} className="mt-6 rounded-full bg-marine px-6 py-3 font-bold text-white hover:bg-marine-clair disabled:opacity-60">
        {enCours ? "Suppression…" : "Supprimer mes données"}
      </button>
    </form>
  );
}
