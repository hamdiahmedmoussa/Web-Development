/*
  LA LANGUE DU SITE (FR / EN)
  Un « contexte » React : tout composant peut demander le contenu dans la langue choisie
  avec useContenu(), sans le recevoir de son parent.
  - Au premier passage : français à Djibouti ou si le navigateur est en français, arabe, somali ou afar, anglais sinon.
  - Le choix du visiteur est retenu dans son navigateur (s'il le permet).
  - <html lang="…"> suit la langue : les lecteurs d'écran prononcent correctement.
*/
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import * as fr from "./data";
import * as en from "./data.en";

export type Langue = "fr" | "en";
type Contenu = typeof fr;

const CONTENUS: Record<Langue, Contenu> = { fr, en };
const CLE = "portfolio-langue";

function langueDeDepart(): Langue {
  try {
    const v = localStorage.getItem(CLE);
    if (v === "fr" || v === "en") return v;
  } catch {
    // Stockage bloqué : on suit la langue du navigateur.
  }
  // À Djibouti, beaucoup de téléphones sont réglés en anglais ou en arabe : on y montre le français (et les prix en FDJ).
  const aDjibouti = Intl.DateTimeFormat().resolvedOptions().timeZone === "Africa/Djibouti";
  return aDjibouti || /^(fr|ar|so|aa)/.test(navigator.language?.toLowerCase() ?? "") ? "fr" : "en";
}

const Contexte = createContext<{ langue: Langue; changer: (l: Langue) => void; c: Contenu }>({
  langue: "fr",
  changer: () => {},
  c: fr,
});

export function FournisseurLangue({ children }: { children: ReactNode }) {
  const [langue, setLangue] = useState<Langue>(langueDeDepart);

  useEffect(() => {
    document.documentElement.lang = langue;
  }, [langue]);

  function changer(l: Langue) {
    setLangue(l);
    try {
      localStorage.setItem(CLE, l);
    } catch {
      // Pas grave : le choix ne sera pas retenu.
    }
  }

  return <Contexte.Provider value={{ langue, changer, c: CONTENUS[langue] }}>{children}</Contexte.Provider>;
}

/** Le contenu (textes, projets, prix…) dans la langue choisie. */
export function useContenu(): Contenu {
  return useContext(Contexte).c;
}

/** La langue choisie et la fonction pour la changer. */
export function useLangue() {
  const { langue, changer } = useContext(Contexte);
  return { langue, changer };
}
