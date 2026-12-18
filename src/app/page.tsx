import { Suspense } from "react";
import Image from "next/image";
import FormulairePreinscription from "@/components/FormulairePreinscription";
import TableauVilles from "@/components/TableauVilles";
import BandeauPhoto from "@/components/BandeauPhoto";
import { FAQ } from "@/lib/faq";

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
      <header className="sticky top-0 z-20 border-b border-marine/10 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-2.5">
          <Image src="/logo.webp" alt="SPORTDATE.fr" width={240} height={60} priority className="h-auto w-32 sm:w-44" />
          <a href="#preinscription" className="shrink-0 rounded-full bg-orange px-5 py-2 text-sm font-bold text-white shadow hover:bg-rouge">
            Me préinscrire
          </a>
        </div>
      </header>

      <BandeauPhoto />

      <section className="bg-creme">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-7 sm:py-14 lg:grid-cols-2 lg:items-center lg:py-20">
          <div>
            <p className="inline-block rounded-full bg-vert/15 px-4 py-1 text-sm font-bold text-marine">Bientôt dans toute la France</p>
            <h1 className="mt-3 text-[1.7rem] font-extrabold leading-tight sm:mt-5 sm:text-5xl">
              Le sport nous rassemble.
              <br />
              <span className="bg-gradient-to-r from-orange to-rouge bg-clip-text text-transparent">La rencontre nous rapproche.</span>
            </h1>
            <p className="mt-4 max-w-xl text-base text-marine/80 sm:mt-6 sm:text-lg">
              SPORTDATE.fr est la communauté multisport des sportifs <strong>majeurs et célibataires</strong>, licenciés ou non.
              Trouvez des partenaires de sport, créez de nouvelles amitiés et, si vous le souhaitez, rencontrez quelqu&apos;un qui
              partage votre passion.
            </p>
            <p className="mt-3 font-bold text-marine">Tous les sports. Tous les niveaux. De vraies rencontres.</p>
            <div className="mt-6 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-4">
              <a href="#preinscription" className="degrade-sd rounded-full px-6 py-3.5 text-base font-extrabold text-white shadow-lg transition hover:brightness-110">
                Me préinscrire gratuitement
              </a>
              <span className="text-sm text-marine/70">Sans engagement, 1 minute.</span>
            </div>
            <ul className="mt-7 grid gap-3 sm:mt-8 sm:grid-cols-2">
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

      <section className="bg-marine text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-vert">Le manifeste</p>
            <h2 className="mt-3 text-3xl font-extrabold">Et si tout commençait par le sport ?</h2>
            <p className="mt-4 text-white/80">
              Ici, on ne fait pas défiler des profils : on se retrouve pour courir, jouer, grimper ou marcher ensemble. Et parfois, un
              peu plus.
            </p>
            <p className="mt-4 text-sm text-white/60">Film de 30 secondes, sous-titré. Les personnes à l&apos;écran sont des images créées pour ce film.</p>
          </div>
          <video
            controls
            playsInline
            preload="none"
            poster="/manifeste/couverture.webp"
            width={720}
            height={1280}
            className="mx-auto aspect-[9/16] w-full max-w-[300px] rounded-3xl bg-black shadow-2xl"
          >
            <source src="/manifeste/manifeste.mp4" type="video/mp4" />
            <track kind="captions" src="/manifeste/sous-titres.vtt" srcLang="fr" label="Français" default />
            Votre navigateur ne lit pas cette vidéo.
          </video>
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

      <section id="faq" className="mx-auto max-w-3xl px-5 py-16">
        <h2 className="text-center text-3xl font-extrabold">Questions fréquentes</h2>
        <div className="mt-8 divide-y divide-marine/10 rounded-3xl border border-marine/10">
          {FAQ.map((f) => (
            <details key={f.q} className="group px-6 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                {f.q}
                <span className="text-xl text-orange transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-marine/80">{f.r}</p>
            </details>
          ))}
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.r } })),
            }),
          }}
        />
      </section>

      <footer className="border-t border-marine/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-marine/60 sm:flex-row sm:justify-between">
          <p>© SPORTDATE.fr</p>
          <div className="flex gap-6">
            <a href="mailto:contact@sportdate.fr" className="hover:underline">contact@sportdate.fr</a>
            <a href="#faq" className="hover:underline">FAQ</a>
            <a href="/confidentialite" className="hover:underline">Confidentialité</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
