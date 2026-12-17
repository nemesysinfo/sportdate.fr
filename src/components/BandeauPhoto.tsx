import { getImageProps } from "next/image";

/**
 * Bandeau photo avec un cadrage dédié par écran :
 * - mobile : groupe de coureurs (cadré sur les visages et les bustes) ;
 * - ordinateur : groupe assis après l'effort.
 * Chargé en priorité (c'est l'image principale de la page).
 */
export default function BandeauPhoto() {
  const commun = { priority: true, sizes: "100vw" } as const;
  const {
    props: { srcSet: srcSetPc },
  } = getImageProps({
    ...commun,
    src: "/hero-desktop.webp",
    alt: "",
    width: 1600,
    height: 900,
  });
  const { props: mobile } = getImageProps({
    ...commun,
    src: "/hero-mobile.webp",
    alt: "",
    width: 800,
    height: 535,
  });

  return (
    <div className="relative h-[230px] overflow-hidden bg-marine sm:h-[340px] lg:h-[400px]">
      <picture>
        <source media="(min-width: 640px)" srcSet={srcSetPc} sizes="100vw" />
        <img
          {...mobile}
          alt="Un groupe mixte de sportifs souriants, en plein air au coucher du soleil"
          className="h-full w-full object-cover object-[center_35%] sm:object-[center_22%]"
        />
      </picture>
    </div>
  );
}
