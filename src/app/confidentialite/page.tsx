import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Confidentialité — SPORTDATE.fr" };

// BROUILLON : à faire valider par un juriste avant mise en ligne publique.
export default function Confidentialite() {
  return (
    <main className="mx-auto max-w-3xl flex-1 px-5 py-12 leading-relaxed">
      <Link href="/" className="text-sm font-semibold text-orange hover:underline">← Retour</Link>
      <h1 className="mt-4 text-3xl font-extrabold">Vos données de préinscription</h1>
      <p className="mt-4"><strong>Responsable du traitement :</strong> SPORTDATE.fr. Contact : <a href="mailto:contact@sportdate.fr" className="underline">contact@sportdate.fr</a>.</p>
      <h2 className="mt-8 text-xl font-bold">Ce que nous collectons</h2>
      <p className="mt-2">Votre email, votre prénom (facultatif), votre ville et code postal, vos sports, ce que vous recherchez, votre souhait d&apos;organiser des sorties et votre déclaration d&apos;être majeur et célibataire.</p>
      <h2 className="mt-8 text-xl font-bold">Pourquoi</h2>
      <p className="mt-2">Pour vous prévenir de l&apos;ouverture de SPORTDATE.fr dans votre ville et décider où lancer les sorties en premier. Base légale : votre consentement, que vous pouvez retirer à tout moment.</p>
      <h2 className="mt-8 text-xl font-bold">Ce que nous affichons</h2>
      <p className="mt-2">Seul le nombre de préinscrits par ville est public, et uniquement pour les villes qui en comptent au moins cinq. Aucune donnée individuelle n&apos;est publiée.</p>
      <h2 className="mt-8 text-xl font-bold">Durée et hébergement</h2>
      <p className="mt-2">Les données sont hébergées dans l&apos;Union européenne et conservées jusqu&apos;à l&apos;ouverture du service dans votre ville, au plus 24 mois, sauf si vous créez un compte.</p>
      <h2 className="mt-8 text-xl font-bold">Vos droits</h2>
      <p className="mt-2">Accès, rectification, effacement, retrait du consentement : écrivez à contact@sportdate.fr. Vous pouvez aussi saisir la CNIL (cnil.fr).</p>
    </main>
  );
}
