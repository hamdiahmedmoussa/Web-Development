import { config } from "../../config";
import { Statut } from "../PiedDePage/Statut";
import { BarreVerre } from "../Verre/BarreVerre";
import "./Entete.css";

/** Une ligne fine pour la maquette, puis la barre en verre prune : le nom du salon et l'état de la boutique. */
export function Entete() {
  return (
    <>
      {config.estUnConcept && <p className="entete__maquette">Projet concept : salon fictif, créé pour montrer une prise de rendez-vous.</p>}
      <BarreVerre>
        <a className="entete__logo" href="#haut">
          Salon <span>Loubane</span>
        </a>
        <a href="#salon" className="entete__statut">
          <Statut compact />
        </a>
      </BarreVerre>
    </>
  );
}
