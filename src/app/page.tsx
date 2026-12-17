import { Suspense } from "react";
import Image from "next/image";
import FormulairePreinscription from "@/components/FormulairePreinscription";
import TableauVilles from "@/components/TableauVilles";

const etapes = [
  { titre: "Je crée mon profil sportif", texte: "Vos sports, votre niveau, vos disponibilités. Licencié ou non, tout le monde est bienvenu." },
  { titre: "Je rejoins des sorties près de chez moi", texte: "Running du dimanche, padel après le travail, rando entre amis : participez ou organisez." },
  { titre: "Et si le cœur m'en dit…", texte: "Activez le mode Rencontre quand vous le souhaitez. Il reste séparé de la communauté sportive." },
];

const engagements = [
  "Réservé aux majeurs célibataires",
  "Localisation approximative, jamais votre adresse",
  "Blocage et signalement en un geste",
  "Communauté et sorties gratuites",
];

export default function Accueil() {
  return (
    <main className="flex-1">
      <header className="relative h-[300px] overflow-hidden sm:h-[420px] lg:h-[520px]">
        <Image
          src="/banniere.webp"
          alt="Un groupe de sportifs souriants court ensemble dans un parc au coucher du soleil"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[right_40%] sm:object-[center_40%]"
        />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-marine/60 to-transparent" />
        <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-4">
          <span className="rounded-2xl bg-white/95 px-3 py-2 shadow-lg">
            <Image src="/logo.webp" alt="SPORTDATE.fr" width={240} height={60} priority className="h-auto w-36 sm:w-52" />
          </span>
          <a href="#preinscription" className="shrink-0 rounded-full bg-orange px-5 py-2 text-sm font-bold text-white shadow-lg hover:bg-rouge">
            Me préinscrire
          </a>
        </div>
      </header>

      <section className="bg-creme">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-2 lg:items-center lg:py-20">
          <div>
            <p className="inline-block rounded-full bg-vert/15 px-4 py-1 text-sm font-bold text-marine">Bientôt dans toute la France</p>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">
              Le sport nous rassemble.
              <br />
              <span className="bg-gradient-to-r from-orange to-rouge bg-clip-text text-transparent">La rencontre nous rapproche.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-marine/80">
              SPORTDATE.fr est la communauté multisport des sportifs <strong>majeurs et célibataires</strong>, licenciés ou non.
              Trouvez des partenaires de pratique, des amis et, si vous le souhaitez, une relation amoureuse.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {engagements.map((e) => (
                <li key={e} className="flex items-start gap-2 text-sm font-semibold">
                  <span className="mt-0.5 text-vert">✓</span> {e}
                </li>
              ))}
            </ul>
          </div>
          <Suspense fallback={<div className="h-72 animate-pulse rounded-3xl bg-marine/90" />}>
            <TableauVilles />
          </Suspense>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-center text-3xl font-extrabold">Comment ça marche</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {etapes.map((e, i) => (
            <div key={e.titre} className="rounded-3xl border border-marine/10 p-6">
              <span className="degrade-sd flex size-10 items-center justify-center rounded-full text-lg font-extrabold text-white">{i + 1}</span>
              <h3 className="mt-4 text-xl font-bold">{e.titre}</h3>
              <p className="mt-2 text-marine/75">{e.texte}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="preinscription" className="bg-creme">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-extrabold">Faites ouvrir votre ville</h2>
            <p className="mt-4 text-marine/80">
              Une communauté sportive n&apos;a de sens que si l&apos;on trouve du monde près de chez soi. Nous ouvrons donc les sorties ville
              par ville, dès qu&apos;il y a assez de sportifs pour bien démarrer.
            </p>
            <p className="mt-4 text-marine/80">
              Vous aimez animer ? Cochez « organiser des sorties » : les premiers organisateurs seront nos partenaires privilégiés pour la bêta.
            </p>
          </div>
          <div className="lg:col-span-3">
            <FormulairePreinscription />
          </div>
        </div>
      </section>

      <footer className="border-t border-marine/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-marine/60 sm:flex-row sm:justify-between">
          <p>© SPORTDATE.fr</p>
          <div className="flex gap-6">
            <a href="mailto:contact@sportdate.fr" className="hover:underline">contact@sportdate.fr</a>
            <a href="/confidentialite" className="hover:underline">Confidentialité</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
