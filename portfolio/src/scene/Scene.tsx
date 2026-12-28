/*
  LA SCÈNE 3D, FIXÉE DERRIÈRE LA PAGE
  Le texte de la page défile par-dessus ; la scène, elle, ne bouge pas :
  c'est la caméra qui se déplace dedans.
*/
import { Canvas, useFrame } from "@react-three/fiber";
import { lazy, Suspense, useEffect, useRef } from "react";
import * as THREE from "three";
import { qualite, REGLAGES, useQualite } from "../qualite";
import { Brume } from "./Brume";
import { horloge } from "./horloge";
import { useNuitFinie } from "./nuit";
import { NUIT } from "./temps";
import { Camera } from "./Camera";
import { ChampDePoints, placerEtoile, placerPoussiere } from "./Etoiles";
import { MotEnParticules } from "./MotEnParticules";
import { MainDoree } from "./main/MainDoree";
import { Surveillance } from "./Surveillance";

// Les effets de lumière (post-traitement) : un fichier à part, jamais téléchargé au niveau « bas ».
const Effets = lazy(() => import("./Effets").then((m) => ({ default: m.Effets })));

/** Les étoiles et la poussière : moins nombreuses une fois la nuit tombée (comme au niveau « bas »). */
function Ciel() {
  const q = useQualite();
  const part = useNuitFinie() ? REGLAGES[0].etoiles : q.etoiles;
  return (
    <>
      <ChampDePoints nombre={3500} part={part} placer={placerEtoile} taille={420} couleur="#ece8df" opacite={0.9} />
      <ChampDePoints
        nombre={700}
        part={part}
        placer={placerPoussiere}
        taille={30}
        couleur="#f3e6c4"
        opacite={0.55}
        derive={1}
      />
    </>
  );
}

/** Les effets de lumière du début : enlevés quand la nuit est tombée, la carte graphique se repose ensuite. */
function Lumieres() {
  const q = useQualite();
  const finie = useNuitFinie();
  const prepare = useRef(false);

  // Pendant que « PORTFOLIO » est immobile, on prépare les couleurs « sans effets » de toute la scène :
  // sinon l'image se figerait un instant au moment où les effets s'en vont.
  useFrame(({ gl, scene, camera }) => {
    if (prepare.current || horloge.depuisDebut() < NUIT.debut - 1) return;
    prepare.current = true;
    const avant = gl.toneMapping;
    gl.toneMapping = THREE.ACESFilmicToneMapping; // le réglage de react-three-fiber sans effets
    gl.compile(scene, camera);
    gl.toneMapping = avant;
  });

  if (finie || q.effets === "aucun") return null;
  return (
    <Suspense fallback={null}>
      <Effets niveau={q.effets} />
    </Suspense>
  );
}

export function Scene({ surPret }: { surPret?: () => void }) {
  // La scène vient d'arriver : l'intro démarre maintenant (une seule fois).
  const prevenir = useRef(surPret);
  useEffect(() => {
    horloge.demarrer();
    prevenir.current?.();
  }, []);
  return (
    <div className="scene" aria-hidden="true">
      <Canvas
        camera={{ fov: 45, near: 0.1, far: 400, position: [0, 46, 34] }}
        dpr={[1, qualite.dpr]}
        gl={{ antialias: false, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#080706"]} />
        <Camera />
        <Ciel />
        <Brume />
        <MotEnParticules />
        <MainDoree />

        <Surveillance />

        <Lumieres />
      </Canvas>
    </div>
  );
}
