import { io } from "next/cache";
import { MIN_AFFICHAGE_TOTAL, SEUIL_OUVERTURE_VILLE } from "@/lib/constants";
import { statsVilles } from "@/lib/store";

export default async function TableauVilles() {
  await io();
  let stats: Awaited<ReturnType<typeof statsVilles>> | null = null;
  try {
    stats = await statsVilles();
  } catch (e) {
    // Le compteur ne doit jamais empêcher l'affichage de la page.
    console.error("[TableauVilles]", e);
  }
  if (!stats) return <TableauIndisponible />;
  const { villes, total } = stats;

  return (
    <div className="rounded-3xl bg-marine p-6 text-white shadow-xl sm:p-8">
      <EnteteFondateur />
      {total >= MIN_AFFICHAGE_TOTAL && (
        <p className="mt-5 text-3xl font-extrabold">
          {total.toLocaleString("fr-FR")} <span className="text-lg font-semibold text-white/70">sportifs déjà préinscrits en France</span>
        </p>
      )}

      {villes.length > 0 && (
        <ul className="mt-6 space-y-3">
          {villes.map((v) => {
            const pct = Math.min(100, Math.round((v.total / SEUIL_OUVERTURE_VILLE) * 100));
            const atteint = v.total >= SEUIL_OUVERTURE_VILLE;
            return (
              <li key={v.ville}>
                <div className="flex justify-between text-sm font-semibold">
                  <span>{v.ville}</span>
                  <span className={atteint ? "text-vert" : "text-white/80"}>
                    {atteint ? "Objectif atteint ✓" : `${v.total} / ${SEUIL_OUVERTURE_VILLE}`}
                  </span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-white/15">
                  <div className={atteint ? "h-full bg-vert" : "degrade-sd h-full"} style={{ width: `${pct}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function EnteteFondateur() {
  return (
    <>
      <p className="text-sm font-semibold uppercase tracking-widest text-vert">Devenez membre fondateur</p>
      <p className="mt-3 text-lg text-white/90">
        L&apos;aventure SPORTDATE.fr commence aujourd&apos;hui. Soyez parmi les premiers sportifs à rejoindre la communauté et
        participez à son ouverture dans votre ville.
      </p>
      <p className="mt-4 rounded-xl bg-white/10 px-4 py-3 text-sm">
        <strong>{SEUIL_OUVERTURE_VILLE} préinscrits</strong> : un premier objectif pour lancer votre communauté locale.
      </p>
    </>
  );
}

function TableauIndisponible() {
  return (
    <div className="rounded-3xl bg-marine p-6 text-white shadow-xl sm:p-8">
      <EnteteFondateur />
    </div>
  );
}
