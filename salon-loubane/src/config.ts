import type { Horaires } from "./types";

/*
  RÉGLAGES DU SALON
  Projet concept : le salon n'existe pas. Il sert à montrer à un salon de beauté
  ce que donne une demande de rendez-vous en ligne. Pour un vrai client : ce fichier et data/.
*/
export const config = {
  nom: "Salon Loubane",
  estUnConcept: true,

  /** Ce qui distingue le salon : réservé aux femmes. */
  promesse: "Réservé aux femmes",

  /**
   * Numéro qui REÇOIT les demandes de rendez-vous.
   * Pendant la démonstration : le numéro professionnel de Hamdi.
   * Pour le vrai site : le numéro WhatsApp du salon.
   */
  whatsappRendezVous: "25377583719",
  /** Numéro du salon affiché sur le site. Vide : le salon est inventé. */
  telephoneSalon: "",

  /** Fuseau horaire : l'état « ouvert » est juste même pour une visiteuse à l'étranger. */
  fuseau: "Africa/Djibouti",

  /** Adresse et horaires inventés. `recherche` vide : pas de lien Google Maps vers un lieu qui n'existe pas. */
  salon: {
    adresse: "Djibouti-ville",
    recherche: "",
    horaires: {
      0: ["09:00", "20:00"],
      1: ["09:00", "20:00"],
      2: ["09:00", "20:00"],
      3: ["09:00", "20:00"],
      4: ["09:00", "20:00"],
      5: ["15:00", "20:00"],
      6: ["09:00", "20:00"],
    } as Horaires,
  },

  /** Vide : un salon inventé n'a pas de réseaux. Pour un vrai client, ajouter ses comptes ici. */
  reseaux: [] as { reseau: "instagram" | "facebook"; pseudo: string; lien: string }[],
};
