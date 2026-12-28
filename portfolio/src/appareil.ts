/*
  CE QUE L'APPAREIL PEUT AFFICHER
  Petit écran ou petit processeur : « leger » sert à choisir le niveau de qualité de départ
  (voir qualite.ts, qui ajuste ensuite la qualité selon la fluidité mesurée).
*/
const petitEcran = window.matchMedia("(max-width: 760px)").matches;
const petitProcesseur = (navigator.hardwareConcurrency ?? 8) <= 4;

/** Three.js a besoin de WebGL 2. Sans lui, inutile de télécharger la 3D : on affiche la page sans elle. */
function peutAfficherLa3D(): boolean {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    // Le navigateur limite le nombre de contextes ouverts : on libère celui du test.
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return gl !== null;
  } catch {
    return false;
  }
}

export const appareil = {
  webgl: peutAfficherLa3D(),
  leger: petitEcran || petitProcesseur,
  mouvementReduit: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  /** Souris précise : on affiche le viseur. Pas sur un écran tactile. */
  pointeurFin: window.matchMedia("(pointer: fine)").matches,
};

