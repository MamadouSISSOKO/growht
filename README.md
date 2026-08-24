# Growht 🌱

App mobile (React Native / Expo) pour se fixer des objectifs quotidiens de
développement personnel, avec rappels et contenu inspirant.

## Lancer le projet

```bash
npm install
npx expo start
```

Puis scanne le QR code affiché avec l'app **Expo Go** (iOS/Android) — ton
téléphone et ton ordinateur doivent être sur le même réseau Wi-Fi.

Pour un aperçu rapide dans le navigateur :

```bash
npx expo start --web
```

## Structure du projet

- `app/` — écrans, avec navigation basée sur les fichiers (expo-router)
  - `(tabs)/index.js` — écran "Aujourd'hui" (liste des objectifs du jour)
  - `(tabs)/inspiration.js` — écran "Inspiration" (pensée du jour)
  - `add-goal.js` — modal de création d'objectif
- `lib/` — logique métier (stockage, notifications, contexte React)
- `components/` — composants réutilisables (ex: GoalCard)
- `constants/` — thème (couleurs/typo) et contenu éditorial

## Fonctionnalités du MVP

- Créer un objectif quotidien avec un rappel optionnel (notification locale)
- Cocher/décocher un objectif pour la journée
- Suivi de "streak" (jours consécutifs réussis)
- Contenu de développement personnel (pensée du jour + liste)
- Tout est stocké en local sur le téléphone (AsyncStorage), pas de backend

## Prochaines étapes possibles

- Historique / calendrier des jours passés
- Synchronisation cloud (Firebase) pour ne pas perdre les données
- Catégories d'objectifs
- Partage de streak
