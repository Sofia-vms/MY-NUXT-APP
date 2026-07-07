# Poppin Hair — Documentation fonctionnelle et technique

Projet réalisé dans le cadre de l'UF DEV — Bachelor 3 Ynov, sujet libre inspiré du sujet initial *Smart Café*.

## 1. Contexte et besoin métier

Poppin Hair est un salon de coiffure afro (tresses, twists, locks, tissages) basé à Lyon. La prise de rendez-vous se faisait jusqu'ici manuellement (réseaux sociaux, téléphone), ce qui génère des erreurs de créneaux, une charge administrative et une expérience client peu professionnelle.

**Besoin métier** : offrir aux clientes une expérience de réservation autonome, moderne et fluide (catalogue de prestations, choix du créneau, coordonnées, acompte), tout en donnant à la gérante une base de données fiable de ses rendez-vous — le même enjeu que le sujet *Smart Café*, transposé à un salon de coiffure indépendant.

## 2. Fonctionnalités (user stories)

- En tant que **cliente**, je consulte le catalogue des prestations avec prix, durée et catégorie, pour choisir celle qui me convient.
- En tant que **cliente**, je sélectionne une prestation, un créneau (jour/heure) et je renseigne mes coordonnées, avec des messages d'erreur explicites si les champs sont invalides.
- En tant que **cliente**, ma réservation est enregistrée en base de données et je peux la confirmer (règlement d'acompte).
- En tant que **cliente**, je peux installer le site comme une application sur mon téléphone (PWA) pour y accéder rapidement.
- En tant que **gérante**, les données de service et de réservation sont centralisées dans une base MySQL plutôt que dispersées.

## 3. Architecture technique

```
Frontend (Vue 3 / Nuxt 4)  ──▶  Backend Nitro (server/api/*)  ──▶  Prisma ORM  ──▶  MySQL (base "poppin_hair")
        │
        └── Service Worker + manifest.webmanifest ──▶ installation mobile (PWA)
```

- **Framework** : Nuxt 4 (Vue 3), choisi car il fournit à la fois le frontend (pages, composants) et le backend (Nitro, dossier `server/`) dans un seul projet cohérent, sans dupliquer la logique de validation ou de configuration.
- **Backend** : routes API Nitro orientées ressources (`server/api/services.get.ts`, `server/api/services/[id].get.ts`, `server/api/reservations.post.ts`, `server/api/reservations/[id].get.ts`, `server/api/reservations/[id]/confirmer.post.ts`).
- **Accès BDD** : Prisma (`server/utils/db.ts`) avec l'adapter `@prisma/adapter-mariadb` (compatible MySQL). Un seul point d'accès à la base, réutilisé par toutes les routes (principe DRY).
- **Base de données** : MySQL, choisie car vue en cours et car le modèle (services / réservations liées par clé étrangère) est naturellement relationnel.
- **Validation** : schémas [Zod](https://zod.dev) côté serveur (`server/api/reservations.post.ts`) — aucune donnée n'atteint la base sans être strictement typée et validée (protection contre les données malformées et une partie des injections).
- **Mobile** : Progressive Web App (manifest + service worker `public/sw.js` + plugin `plugins/pwa.client.ts`) permettant l'installation sur écran d'accueil Android/iOS avec un fonctionnement en mode autonome (`display: standalone`) et un cache applicatif basique pour les temps de chargement.

### Bonnes pratiques de conception

- **Séparation des responsabilités** : les pages Vue ne contiennent aucune logique d'accès aux données (elles appellent l'API via `useFetch`/`$fetch`), la validation métier est centralisée côté serveur, l'accès Prisma est mutualisé dans `server/utils/db.ts` (évite de dupliquer l'instanciation du client — principe DRY, évite l'épuisement des connexions MySQL en dev).
- **Modularité** : composants atomiques réutilisables (`AtomsAppButton`, `AtomsAppText`, `AtomsAppHeading`) et composants métier (`MoleculesServiceCard`).
- **KISS** : pas de couche d'abstraction supplémentaire (repository/service layer) vu la taille du projet — Prisma est déjà l'abstraction d'accès aux données, une couche en plus aurait ajouté de la complexité sans bénéfice réel ici.

## 4. Modèle de données

```
Service (1) ──────< (N) Reservation
```

| Table `services`      | Type      | Détail                                  |
|------------------------|-----------|------------------------------------------|
| id                     | INT PK AI | identifiant                               |
| nom                    | VARCHAR   | nom de la prestation                      |
| description            | TEXT      | description                               |
| prix_min / prix_max    | FLOAT     | fourchette de prix                        |
| duree                  | INT       | durée en minutes                          |
| image                  | VARCHAR   | chemin de l'image                         |
| categorie              | VARCHAR   | Tresses / Twists / Locks / Tissage        |

| Table `reservations`   | Type      | Détail                                    |
|------------------------|-----------|--------------------------------------------|
| id                     | INT PK AI | identifiant                                 |
| clientNom              | VARCHAR   | nom du client                               |
| clientEmail            | VARCHAR   | email du client                             |
| clientTelephone        | VARCHAR   | téléphone du client                         |
| serviceId              | INT FK    | référence vers `services.id`                |
| date / heure           | VARCHAR   | créneau choisi                              |
| longueur               | VARCHAR?  | option de longueur (facultative)            |
| acompte                | FLOAT     | montant de l'acompte (20€ par défaut)       |
| statut                 | ENUM      | EN_ATTENTE / CONFIRMEE / ANNULEE            |
| createdAt              | DATETIME  | date de création                            |

Schéma complet : `prisma/schema.prisma`. Données de démonstration : `prisma/seed.ts` (12 prestations réelles du salon).

## 5. Endpoints API

| Méthode | Route                                  | Description                                  |
|---------|------------------------------------------|-----------------------------------------------|
| GET     | `/api/services`                          | Liste des prestations                         |
| GET     | `/api/services/:id`                      | Détail d'une prestation                       |
| POST    | `/api/reservations`                      | Créer une réservation (validation Zod)        |
| GET     | `/api/reservations/:id`                  | Détail d'une réservation (avec sa prestation) |
| POST    | `/api/reservations/:id/confirmer`        | Confirmer une réservation (statut → CONFIRMEE)|

Toutes les erreurs (400/404/422) renvoient un message explicite exploité côté frontend pour afficher des retours clairs à l'utilisatrice (chargement, succès, échec).

## 6. Sécurité

- Validation stricte des entrées (Zod) avant toute écriture en base.
- Requêtes Prisma paramétrées (protection native contre l'injection SQL, pas de concaténation de chaînes SQL manuelle).
- Secrets (`DATABASE_URL`) dans `.env`, exclu du dépôt Git (`.gitignore`).
- ⚠️ Point de vigilance identifié en cours de projet : le remote Git contenait un token GitHub en clair dans l'URL — à révoquer et remplacer par une authentification SSH ou un gestionnaire d'identifiants.

## 7. Accessibilité & responsive

- Attribut `lang="fr"` sur le document, labels de formulaire associés à leurs champs (`for`/`id`), messages d'erreur en `role="alert"`, navigation clavier sur les créneaux horaires (`tabindex`, gestion de `@keydown.enter`), attribut `title` sur l'iframe Google Maps.
- Mise en page responsive (grilles CSS avec `@media`) testée sur les breakpoints desktop / tablette / mobile pour les pages Services, Réservation et Finalisation.

## 8. Installation et lancement

```bash
npm install

# Base de données MySQL locale nécessaire (voir .env pour les identifiants)
npx prisma db push        # synchronise le schéma
npx tsx prisma/seed.ts    # injecte les prestations de démonstration

npm run dev                # http://localhost:3000
```

## 9. Pistes d'évolution

- Authentification pour un espace de gestion réservé à la gérante (liste des réservations, statuts).
- Vrai paiement en ligne (intégration PayPal/Stripe en environnement sandbox réel).
- Application mobile native (Capacitor/React Native) si le volume d'utilisatrices mobiles le justifie.
- Notifications email/SMS de confirmation et de rappel de rendez-vous.
