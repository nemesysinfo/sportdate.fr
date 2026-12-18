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
      <h2 className="mt-8 text-xl font-bold">E-mails</h2>
      <p className="mt-2">Après votre préinscription, nous vous envoyons un e-mail pour confirmer votre adresse. Chaque e-mail contient un lien pour supprimer vos données en un clic. Nous ne vendons ni ne louons jamais votre adresse.</p>
      <h2 className="mt-8 text-xl font-bold">Hébergement</h2>
      <ul className="mt-2 list-disc space-y-1 pl-6">
        <li>Base de données : Supabase, serveurs situés à Londres (Royaume-Uni). Le Royaume-Uni bénéficie d&apos;une décision d&apos;adéquation de la Commission européenne, qui reconnaît un niveau de protection des données équivalent à celui de l&apos;Union européenne.</li>
        <li>Site web : Vercel Inc. (États-Unis).</li>
        <li>E-mails : OVHcloud (France).</li>
      </ul>
      <h2 className="mt-8 text-xl font-bold">Mesure d&apos;audience</h2>
      <p className="mt-2">Nous mesurons la fréquentation du site de façon anonyme et agrégée (pages vues, pays, type d&apos;appareil, site d&apos;origine), sans cookie et sans suivi d&apos;un site à l&apos;autre.</p>
      <h2 className="mt-8 text-xl font-bold">Durée de conservation</h2>
      <p className="mt-2">Vos données sont conservées jusqu&apos;à l&apos;ouverture du service dans votre ville, au plus 24 mois, sauf si vous créez un compte.</p>
      <h2 className="mt-8 text-xl font-bold">Vos droits</h2>
      <p className="mt-2">Accès, rectification, effacement, retrait du consentement : utilisez le lien présent dans nos e-mails ou écrivez à <a href="mailto:contact@sportdate.fr" className="underline">contact@sportdate.fr</a>. Vous pouvez aussi saisir la CNIL (cnil.fr).</p>
    </main>
  );
}
