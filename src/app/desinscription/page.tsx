import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import FormulaireDesinscription from "@/components/FormulaireDesinscription";

export const metadata: Metadata = { title: "Désinscription — SPORTDATE.fr", robots: { index: false } };

export default function Page({ searchParams }: PageProps<"/desinscription">) {
  return (
    <main className="mx-auto max-w-xl flex-1 px-5 py-16 text-center">
      <h1 className="text-3xl font-extrabold">Supprimer ma préinscription</h1>
      <Suspense fallback={null}>
        <Contenu searchParams={searchParams} />
      </Suspense>
      <Link href="/" className="mt-8 inline-block font-semibold text-orange hover:underline">← Retour au site</Link>
    </main>
  );
}

async function Contenu({ searchParams }: { searchParams: PageProps<"/desinscription">["searchParams"] }) {
  const t = (await searchParams).t;
  if (typeof t !== "string") {
    return (
      <p className="mt-4 text-marine/80">
        Utilisez le lien reçu par e-mail, ou écrivez-nous à{" "}
        <a href="mailto:contact@sportdate.fr" className="underline">contact@sportdate.fr</a>.
      </p>
    );
  }
  return <FormulaireDesinscription jeton={t} />;
}
