/*
  LE GARDE-FOU DE LA SCÈNE 3D
  Dans React, une erreur que personne n'attrape efface TOUTE la page : si la 3D ne démarre pas
  (vieux téléphone, carte graphique bloquée, fichier mal téléchargé), l'écran devient noir.
  Un « error boundary » attrape l'erreur ici : seule la 3D disparaît, le texte et les boutons restent.
  React demande une classe pour ça : c'est le seul composant du projet qui n'est pas une fonction.
*/
import { Component, type ReactNode } from "react";

interface Proprietes {
  children: ReactNode;
  /** Appelée une fois si la 3D échoue, pour que la page affiche sa version sans 3D. */
  surEchec: () => void;
}

export class GardeScene extends Component<Proprietes, { enPanne: boolean }> {
  state = { enPanne: false };

  static getDerivedStateFromError() {
    return { enPanne: true };
  }

  componentDidCatch(erreur: unknown) {
    console.warn("Scène 3D indisponible, la page continue sans elle.", erreur);
    this.props.surEchec();
  }

  render() {
    return this.state.enPanne ? null : this.props.children;
  }
}
