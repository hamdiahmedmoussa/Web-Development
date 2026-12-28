/*
  LES FAISCEAUX DE LUMIÈRE DE L'ACCUEIL
  Ils sortent du bout de l'index et s'ouvrent en éventail vers le HAUT pendant que la main monte.
  Un seul plan face à la caméra : c'est le shader qui dessine les 11 faisceaux d'un coup
  (bien moins coûteux que 11 plans transparents les uns sur les autres).
  Ils jaillissent pendant la montée, se calment pour laisser le texte lisible,
  et s'éteignent quand la main part compter (ils cacheraient les cartes).
  « Animations réduites » : ils sont là tout de suite, calmes et immobiles.
*/
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { appareil } from "../../appareil";
import { defilement } from "../../defilement";
import { horloge, lisse } from "../horloge";
import { MONTEE_MAIN } from "../temps";

/** Combien la main a quitté le décor pour la section « boîte à outils » (0 = accueil, 1 = devant la caméra). */
export function presenceCompte() {
  return lisse(defilement.competences.entree);
}

/**
 * Où en sont les faisceaux : `ouverture` (0 → 1 : ils s'allongent) et `force` (leur éclat).
 * La force passe par un sommet pendant la montée, puis redescend à `calme`.
 */
function jaillissement(calme: number) {
  const reste = 1 - presenceCompte();
  if (appareil.mouvementReduit) return { ouverture: 1, force: calme * reste };
  const t = (horloge.depuisDebut() - MONTEE_MAIN.debut) / MONTEE_MAIN.duree;
  const ouverture = lisse((t - 0.1) / 0.9);
  const retour = lisse((t - 1.2) / 1.8);
  return { ouverture, force: ouverture * (1 + (calme - 1) * retour) * reste };
}

const sommet = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentEclat = /* glsl */ `
  uniform float uTemps;
  uniform float uOuverture;
  uniform float uForce;
  varying vec2 vUv;
  const float NOMBRE = 11.0;
  const float OUVERTURE = 1.2; // l'éventail va de -1,2 à +1,2 radian (environ 70° de chaque côté de la verticale)

  float hasard(float n) { return fract(sin(n * 91.345) * 47453.5453); }

  void main() {
    // Le bas du plan est au bout du doigt : x va de -1 à 1, y de 0 à 1.
    vec2 p = vec2((vUv.x - 0.5) * 2.0, vUv.y);
    float r = length(p);
    float angle = atan(p.x, p.y) + sin(uTemps * 0.25) * 0.03; // 0 = tout droit vers le haut
    if (r > 1.0 || abs(angle) >= OUVERTURE) discard;

    // L'éventail est coupé en 11 parts : un faisceau par part, chacun avec sa largeur et sa longueur.
    float part = (angle / OUVERTURE * 0.5 + 0.5) * NOMBRE;
    float n = floor(part);
    float h1 = hasard(n + 1.0);
    float h2 = hasard(n + 31.0);
    float h3 = hasard(n + 67.0);

    float centre = 0.5 + (h1 - 0.5) * 0.36;
    float largeur = mix(0.2, 0.42, h2);
    float bord = clamp(1.0 - abs(fract(part) - centre) / largeur, 0.0, 1.0);
    float longueur = mix(0.6, 1.0, h3) * uOuverture + 0.001;
    float fin = clamp(1.0 - r / longueur, 0.0, 1.0);
    float souffle = 0.82 + 0.18 * sin(uTemps * 0.7 + h1 * 40.0);
    float a = pow(bord, 1.6) * pow(fin, 1.35) * souffle * uForce;

    vec3 couleur = mix(vec3(1.0, 0.62, 0.24), vec3(1.0, 0.82, 0.45), h2);
    couleur = mix(couleur, vec3(1.0, 0.88, 0.6), step(0.8, h3));
    gl_FragColor = vec4(couleur * a, a);
  }
`;

const LONGUEUR = 17;

/** L'éventail de faisceaux, à placer dans le groupe qui suit le bout de l'index. */
export function Eclat() {
  const plan = useRef<THREE.Mesh>(null);
  const geometrie = useMemo(() => {
    const g = new THREE.PlaneGeometry(LONGUEUR * 2, LONGUEUR);
    g.translate(0, LONGUEUR / 2, 0); // le bas du plan au point d'origine : le bout du doigt
    return g;
  }, []);
  const materiau = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uTemps: { value: 0 }, uOuverture: { value: 0 }, uForce: { value: 0 } },
        vertexShader: sommet,
        fragmentShader: fragmentEclat,
      }),
    [],
  );

  useFrame(({ camera, clock }) => {
    if (!plan.current) return;
    const { ouverture, force } = jaillissement(0.5);
    plan.current.visible = force > 0.003; // rien à dessiner : la carte graphique se repose
    plan.current.quaternion.copy(camera.quaternion);
    materiau.uniforms.uTemps.value = appareil.mouvementReduit ? 0 : clock.elapsedTime;
    materiau.uniforms.uOuverture.value = ouverture;
    materiau.uniforms.uForce.value = force * 1.1;
  });

  return <mesh ref={plan} geometry={geometrie} material={materiau} />;
}
