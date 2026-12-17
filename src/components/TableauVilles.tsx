import { io } from "next/cache";
import { SEUIL_OUVERTURE_VILLE } from "@/lib/constants";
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
      <p className="text-sm font-semibold uppercase tracking-widest text-vert">Ouverture ville par ville</p>
      <p className="mt-2 text-4xl font-extrabold">
        {total.toLocaleString("fr-FR")} <span className="text-lg font-semibold text-white/70">{total > 1 ? "préinscrits" : "préinscrit"} en France</span>
      </p>
      <p className="mt-2 text-sm text-white/70">
        Les sorties ouvrent dans une ville dès {SEUIL_OUVERTURE_VILLE} préinscrits, pour que vous trouviez du monde dès le premier jour.
      </p>

      {villes.length === 0 ? (
        <p className="mt-6 rounded-xl bg-white/10 px-4 py-3 text-sm">
          Aucune ville n&apos;est encore lancée. Soyez parmi les premiers et faites décoller la vôtre !
        </p>
      ) : (
        <ul className="mt-6 space-y-3">
          {villes.map((v) => {
            const pct = Math.min(100, Math.round((v.total / SEUIL_OUVERTURE_VILLE) * 100));
            const ouverte = v.total >= SEUIL_OUVERTURE_VILLE;
            return (
              <li key={v.ville}>
                <div className="flex justify-between text-sm font-semibold">
                  <span>{v.ville}</span>
                  <span className={ouverte ? "text-vert" : "text-white/80"}>
                    {ouverte ? "Ouverte ✓" : `${v.total} / ${SEUIL_OUVERTURE_VILLE}`}
                  </span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-white/15">
                  <div className={ouverte ? "h-full bg-vert" : "degrade-sd h-full"} style={{ width: `${pct}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function TableauIndisponible() {
  return (
    <div className="rounded-3xl bg-marine p-6 text-white shadow-xl sm:p-8">
      <p className="text-sm font-semibold uppercase tracking-widest text-vert">Ouverture ville par ville</p>
      <p className="mt-3 text-2xl font-extrabold">Les sorties ouvrent dès {SEUIL_OUVERTURE_VILLE} préinscrits dans votre ville.</p>
      <p className="mt-2 text-sm text-white/70">Préinscrivez-vous pour faire décoller la vôtre !</p>
    </div>
  );
}
