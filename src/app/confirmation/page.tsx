import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { confirmer } from "@/lib/store";

export const metadata: Metadata = { title: "Confirmation — SPORTDATE.fr", robots: { index: false } };

export default function Page({ searchParams }: PageProps<"/confirmation">) {
  return (
    <main className="mx-auto max-w-xl flex-1 px-5 py-16 text-center">
      <Suspense fallback={<p className="text-marine/70">Confirmation en cours…</p>}>
        <Resultat searchParams={searchParams} />
      </Suspense>
      <Link href="/" className="mt-8 inline-block font-semibold text-orange hover:underline">← Retour au site</Link>
    </main>
  );
}

async function Resultat({ searchParams }: { searchParams: PageProps<"/confirmation">["searchParams"] }) {
  const t = (await searchParams).t;
  let ville: string | null = null;
  let erreur = false;
  try {
    ville = typeof t === "string" ? await confirmer(t) : null;
  } catch (e) {
    console.error(e);
    erreur = true;
  }
  if (erreur) {
    return <p className="text-lg">Une erreur est survenue. Réessayez dans quelques instants.</p>;
  }
  if (!ville) {
    return (
      <>
        <h1 className="text-3xl font-extrabold">Lien invalide</h1>
        <p className="mt-4 text-marine/80">Ce lien de confirmation n&apos;est pas reconnu. Votre préinscription a peut-être été supprimée.</p>
      </>
    );
  }
  return (
    <>
      <p className="text-5xl">🎉</p>
      <h1 className="mt-4 text-3xl font-extrabold">Adresse confirmée !</h1>
      <p className="mt-4 text-marine/80">
        Merci ! Vous faites partie des membres fondateurs de SPORTDATE.fr. Nous vous préviendrons dès l&apos;ouverture à {ville}.
      </p>
    </>
  );
}
