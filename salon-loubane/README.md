# Salon Loubane · projet concept

Projet concept : un salon de beauté **inventé**, réservé aux femmes, pour montrer une demande de
rendez-vous en ligne. Construite à partir de la démo Han'sCake.

React, Vite, TypeScript, Motion (`motion/react`), CSS simple.

## Lancer le site

```bash
npm install
npm run dev       # http://localhost:5173
npm run images    # convertit les PNG de public/images/ en WebP
npm test
```

## Les sections

| Section | Composant |
|---|---|
| Ouverture : « Un moment rien que pour vous » et un motif de henné qui se dessine | `components/Accueil` |
| Carte des prestations : un toucher ouvre la demande de rendez-vous | `components/Prestations` |
| Réalisations par thème, « Je veux ce style » | `components/Galerie` |
| Bon à savoir | `components/FAQ` |
| Demande de rendez-vous (jour + matin / après-midi / fin de journée) et aperçu du message WhatsApp | `components/Reservation` |
| Le salon (ouvert / fermé, horaires, itinéraire) et contacts avec icônes | `components/PiedDePage` |
| Bulle « Un rendez-vous ? » | `components/Bulle` |

## Où modifier quoi

| Je veux changer… | Fichier |
|---|---|
| Numéro qui reçoit les rendez-vous, adresse, horaires, réseaux | `src/config.ts` |
| Prestations | `src/data/prestations.ts` |
| Photos des réalisations | `src/data/galerie.ts` + `public/images/galerie/` |
| Bon à savoir | `src/data/faq.ts` |
| Couleurs et polices | `src/styles/variables.css` |

⚠️ `config.whatsappRendezVous` est le numéro de Hamdi pendant la démo. Pour le vrai site : celui du salon.

## Ce qui est inventé

- **Inventé** : le salon, son nom, ses prestations et ses horaires. Aucun vrai salon n'est représenté.
- **À fournir** : les photos des réalisations (`coiffure-1.png`, `mariee-1.png`, `ongles-1.png`, `henne-1.png`…),
  celles d'un vrai client, avec son accord.
