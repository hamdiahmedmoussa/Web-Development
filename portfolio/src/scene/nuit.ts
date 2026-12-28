/*
  LA NUIT QUI TOMBE APRÈS « PORTFOLIO » (voulu par Hamdi : le fond devient presque noir, plus luxueux)
  Avant, ça n'arrivait que sur les appareils lents, quand ils coupaient les effets de lumière.
  Maintenant c'est le même rendu partout : pendant que « PORTFOLIO » se disperse,
    - le halo, les coins sombres et le grain s'éteignent (Effets.tsx), puis ne sont plus calculés du tout ;
    - les nuages et le ciel prennent leur couleur brute, plus profonde ;
    - le nom garde moins de particules, mais plus grosses : des paillettes bien nettes ;
    - il reste moins d'étoiles.
  Tout finit exactement sur le niveau de qualité « bas » : si un appareil lent baisse sa qualité ensuite,
  l'image ne change plus. La main n'arrive qu'après.
*/
import { useFrame } from "@react-three/fiber";
import { useState } from "react";
import { appareil } from "../appareil";
import { horloge, lisse } from "./horloge";
import { NUIT } from "./temps";

/** 0 = éclairage du début, 1 = nuit complète. */
export function nuit(): number {
  if (appareil.mouvementReduit) return 1;
  return lisse((horloge.depuisDebut() - NUIT.debut) / NUIT.duree);
}

/** Vrai une fois la nuit complète (le composant se redessine à ce moment-là). */
export function useNuitFinie(): boolean {
  const [finie, setFinie] = useState(appareil.mouvementReduit);
  useFrame(() => {
    if (!finie && nuit() >= 1) setFinie(true);
  });
  return finie;
}
