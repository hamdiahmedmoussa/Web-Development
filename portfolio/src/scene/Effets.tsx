/*
  LES EFFETS DE LUMIÈRE (post-traitement)
  Dans un fichier à part : téléchargé seulement si le niveau de qualité les demande.
  « tous » = halo doré + coins assombris + grain de film ; « halo » = le halo seul.
  Ils ne servent qu'au début : ils s'éteignent en douceur quand la nuit tombe (voir nuit.ts).
*/
import { useFrame } from "@react-three/fiber";
import { Bloom, EffectComposer, Noise, Vignette } from "@react-three/postprocessing";
import { Effect, type BloomEffect, type NoiseEffect, type VignetteEffect } from "postprocessing";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { nuit } from "./nuit";

/*
  Avec les effets, les couleurs passent par une conversion (linéaire → écran) qui éclaircit les nuages.
  Sans effets, elles s'affichent telles quelles, plus sombres. Cette passe glisse de l'un à l'autre :
  à uNuit = 1, l'image est la même qu'avec les effets coupés, et on peut les enlever sans saut.
*/
const fragment = /* glsl */ `
  uniform float uNuit;
  const vec3 FOND = vec3(8.0, 7.0, 6.0) / 255.0; // #080706, le fond de la scène

  vec3 versEcran(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, 0.0), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
  vec3 versLineaire(vec3 c) { return mix(c / 12.92, pow((max(c, 0.0) + 0.055) / 1.055, vec3(2.4)), step(0.04045, c)); }

  void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
    vec3 c = clamp(inputColor.rgb, 0.0, 1.0);
    vec3 brut = FOND + max(c - versLineaire(FOND), 0.0) * 0.97; // le fond reste exactement #080706
    outputColor = vec4(versLineaire(mix(versEcran(c), brut, uNuit)), inputColor.a);
  }
`;

class EffetNuit extends Effect {
  constructor() {
    super("EffetNuit", fragment, { uniforms: new Map([["uNuit", new THREE.Uniform(0)]]) });
  }
}

export function Effets({ niveau }: { niveau: "halo" | "tous" }) {
  const halo = useRef<BloomEffect>(null);
  const coins = useRef<VignetteEffect>(null);
  const grain = useRef<NoiseEffect>(null);
  const sombre = useMemo(() => new EffetNuit(), []);
  const reglage = niveau === "halo" ? { force: 0.7, seuil: 0.5 } : { force: 0.8, seuil: 0.45 };

  useFrame(() => {
    const n = nuit();
    sombre.uniforms.get("uNuit")!.value = n;
    if (halo.current) halo.current.intensity = reglage.force * (1 - n);
    if (coins.current) coins.current.darkness = 0.75 * (1 - n);
    if (grain.current) grain.current.blendMode.opacity.value = 0.035 * (1 - n);
  });

  const lueur = <Bloom ref={halo} mipmapBlur intensity={reglage.force} luminanceThreshold={reglage.seuil} luminanceSmoothing={0.3} />;
  if (niveau === "halo") {
    return (
      <EffectComposer multisampling={0}>
        {lueur}
        <primitive object={sombre} />
      </EffectComposer>
    );
  }
  return (
    <EffectComposer multisampling={0}>
      {lueur}
      <Vignette ref={coins} offset={0.25} darkness={0.75} />
      <Noise ref={grain} opacity={0.035} />
      <primitive object={sombre} />
    </EffectComposer>
  );
}
