"use client";

import { startTransition, useActionState } from "react";
import { preinscrire, type EtatFormulaire } from "@/app/actions";
import { GRANDES_VILLES, INTENTIONS, SPORTS } from "@/lib/constants";

const initial: EtatFormulaire = { statut: "initial" };

function Erreur({ texte }: { texte?: string }) {
  return texte ? <p className="mt-1 text-sm text-rouge">{texte}</p> : null;
}

export default function FormulairePreinscription() {
  const [etat, action, enCours] = useActionState(preinscrire, initial);
  const champs = etat.statut === "erreur" ? etat.champs ?? {} : {};

  if (etat.statut === "ok") {
    return (
      <div className="rounded-3xl bg-white p-8 text-center shadow-xl ring-1 ring-marine/10" role="status">
        <p className="text-5xl">🎉</p>
        <h3 className="mt-4 text-2xl font-extrabold">
          {etat.dejaInscrit ? "Vous êtes déjà sur la liste !" : "Bienvenue dans l'équipe !"}
        </h3>
        <p className="mt-3 text-marine/80">
          {etat.ville
            ? `Nous vous préviendrons dès que les sorties ouvrent à ${etat.ville}.`
            : "Nous vous préviendrons dès l'ouverture."}{" "}
          Parlez-en à vos partenaires d&apos;entraînement : plus votre ville compte d&apos;inscrits, plus vite elle ouvre.
        </p>
        {etat.emailEnvoye && (
          <p className="mt-4 rounded-xl bg-vert/15 px-4 py-3 text-sm font-semibold">
            📩 Un e-mail de confirmation vient de vous être envoyé. Pensez à vérifier vos courriers indésirables.
          </p>
        )}
      </div>
    );
  }

  return (
    <form
      // onSubmit plutôt que action : évite que React vide le formulaire quand il y a une erreur.
      onSubmit={(e) => {
        e.preventDefault();
        const donnees = new FormData(e.currentTarget);
        startTransition(() => action(donnees));
      }}
      noValidate className="rounded-3xl bg-white p-6 shadow-xl ring-1 ring-marine/10 sm:p-8">
      <h3 className="text-2xl font-extrabold">Je me préinscris</h3>
      <p className="mt-1 text-sm text-marine/70">Gratuit, sans engagement. 1 minute.</p>

      {etat.statut === "erreur" && (
        <p className="mt-4 rounded-xl bg-rouge/10 px-4 py-3 text-sm font-semibold text-rouge" role="alert">
          {etat.message}
        </p>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-semibold">Prénom <span className="font-normal text-marine/60">(facultatif)</span></span>
          <input name="prenom" maxLength={40} autoComplete="given-name" className="champ" />
        </label>
        <label className="block">
          <span className="text-sm font-semibold">Email</span>
          <input name="email" type="email" required autoComplete="email" className="champ" />
          <Erreur texte={champs.email} />
        </label>
        <label className="block">
          <span className="text-sm font-semibold">Ville</span>
          <input name="ville" required list="villes" autoComplete="address-level2" className="champ" />
          <datalist id="villes">
            {GRANDES_VILLES.map((v) => (
              <option key={v} value={v} />
            ))}
          </datalist>
          <Erreur texte={champs.ville} />
        </label>
        <label className="block">
          <span className="text-sm font-semibold">Code postal</span>
          <input name="code_postal" required inputMode="numeric" maxLength={5} autoComplete="postal-code" className="champ" />
          <Erreur texte={champs.code_postal} />
        </label>
      </div>

      <fieldset className="mt-6">
        <legend className="text-sm font-semibold">Vos sports</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {SPORTS.map((s) => (
            <label key={s} className="puce">
              <input type="checkbox" name="sports" value={s} className="peer sr-only" />
              <span>{s}</span>
            </label>
          ))}
        </div>
        <Erreur texte={champs.sports} />
      </fieldset>

      <fieldset className="mt-6">
        <legend className="text-sm font-semibold">Ce que vous cherchez</legend>
        <div className="mt-2 grid gap-2">
          {INTENTIONS.map((i) => (
            <label key={i.value} className="flex items-center gap-3 rounded-xl border border-marine/15 px-4 py-3 has-[:checked]:border-orange has-[:checked]:bg-orange/5">
              <input type="checkbox" name="intentions" value={i.value} className="size-4 accent-orange" />
              <span>{i.label}</span>
            </label>
          ))}
        </div>
        <p className="mt-1 text-xs text-marine/60">Le mode Rencontre reste toujours facultatif et séparé de la communauté sportive.</p>
        <Erreur texte={champs.intentions} />
      </fieldset>

      <label className="mt-6 flex items-start gap-3">
        <input type="checkbox" name="organisateur" className="mt-1 size-4 accent-vert" />
        <span>J&apos;aimerais <strong>organiser des sorties</strong> dans ma ville.</span>
      </label>

      <label className="mt-4 flex items-start gap-3">
        <input type="checkbox" name="majeur_celibataire" required className="mt-1 size-4 accent-orange" />
        <span>Je déclare avoir <strong>18 ans ou plus</strong> et être <strong>célibataire</strong>.</span>
      </label>
      <Erreur texte={champs.majeur_celibataire} />

      <label className="mt-4 flex items-start gap-3 text-sm text-marine/80">
        <input type="checkbox" name="consentement" required className="mt-1 size-4 accent-orange" />
        <span>
          J&apos;accepte que SPORTDATE.fr utilise ces informations pour me prévenir de l&apos;ouverture dans ma ville.
          Je peux me désinscrire à tout moment. <a href="/confidentialite" className="underline">En savoir plus</a>
        </span>
      </label>
      <Erreur texte={champs.consentement} />

      {/* Champ piège pour les robots */}
      <input type="text" name="site_web" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <button
        type="submit"
        disabled={enCours}
        className="degrade-sd mt-6 w-full rounded-full px-6 py-4 text-lg font-extrabold text-white shadow-lg transition hover:brightness-110 disabled:opacity-60"
      >
        {enCours ? "Envoi…" : "Je rejoins SPORTDATE"}
      </button>
    </form>
  );
}
