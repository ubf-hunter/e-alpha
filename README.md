<div align="center">

# 📚 Alpha E-Learning

**Application mobile d'e-learning pour collégiens et lycéens camerounais**
**Mobile e-learning app for Cameroonian middle- and high-school students**

[![Licence : MIT](https://img.shields.io/badge/licence-MIT-blue.svg)](LICENSE)
[![Expo](https://img.shields.io/badge/Expo-SDK%2055-000020.svg?logo=expo&logoColor=white)](https://expo.dev/)
[![React Native](https://img.shields.io/badge/React%20Native-0.83-61DAFB.svg?logo=react&logoColor=white)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-2.99-3ECF8E.svg?logo=supabase&logoColor=white)](https://supabase.com/)
[![NativeWind](https://img.shields.io/badge/NativeWind-4.2-06B6D4.svg?logo=tailwindcss&logoColor=white)](https://www.nativewind.dev/)

🇫🇷 **Français** · [🇬🇧 English](#-english)

</div>

---

## 🇫🇷 À propos

**Alpha E-Learning** est une **application mobile** pour élèves du collège et du lycée à **Yaoundé** (et ailleurs au Cameroun). Elle apporte les cours, les chapitres, les leçons, les corrections d'anciens sujets et un système de défis quotidiens dans un format pensé pour un téléphone bas-de-gamme, à faible débit, avec des coupures fréquentes.

<div align="center">

<img src="docs/ui1.jpeg" alt="Aperçu de l'application 1" width="240" />
&nbsp;&nbsp;
<img src="docs/ui2.jpeg" alt="Aperçu de l'application 2" width="240" />

</div>

## ✨ Fonctionnalités

- 🏫 **Onboarding scolaire** — choix de l'école (collège / lycée), classe et centre d'examen
- 📚 **Catalogue de cours** — cours structurés en chapitres puis en leçons
- 📖 **Contenus de leçons** — texte, images, vidéos, exercices intégrés
- 📊 **Suivi de progression** — pourcentage par cours, chapitre, leçon
- 📝 **Corrections d'annales** — upload de copie, historique de correction, retour détaillé
- 🎯 **Défis quotidiens & classement** — micro-défis avec un leaderboard
- 🔔 **Notifications** — rappels de leçons et échéances
- 📴 **Session persistante** — reconnexion silencieuse après relance de l'app

## 🛠️ Stack technique

| Technologie | Rôle |
|---|---|
| **React Native 0.83** | Framework mobile |
| **Expo SDK 55** | Toolchain, services natifs |
| **Expo Router 5** | Navigation file-based |
| **TypeScript 5.9** | Typage statique |
| **NativeWind 4.2** + **Tailwind CSS 3.4** | Styles utilitaires |
| **Supabase (JS 2.99)** | Auth, base de données, storage |
| **Reanimated 4 + Gesture Handler** | Animations, gestes |
| **AsyncStorage** | Persistance locale (sessions, cache) |
| **Expo Image Picker / File System / Document Picker** | Upload de copies |

## 🚀 Installation

```bash
git clone https://github.com/ubf-hunter/e-alpha.git
cd e-alpha
npm install
```

Créez un fichier `.env` (ou remplissez les variables Expo) avec :

```env
EXPO_PUBLIC_SUPABASE_URL=...
EXPO_PUBLIC_SUPABASE_ANON_KEY=...
```

Puis :

```bash
npx expo start
```

Scannez le QR code avec **Expo Go** sur Android/iOS.

## 🗄️ Base de données Supabase

Le schéma SQL est versionné dans `supabase/schema.sql`, avec un jeu de données de test dans `supabase/seed.sql`.

Pour initialiser un projet Supabase :

1. Créez un projet sur [supabase.com](https://supabase.com).
2. Ouvrez **SQL Editor** et exécutez `supabase/schema.sql` puis `supabase/seed.sql`.
3. Renseignez `EXPO_PUBLIC_SUPABASE_URL` et `EXPO_PUBLIC_SUPABASE_ANON_KEY` dans votre `.env`.

Principales tables : `schools`, `courses`, `chapters`, `lessons`, `lesson_contents`, `user_profiles`, `user_progress`, `corrections`, `correction_history`, `daily_challenges`, `challenge_completions`, `notifications`.

## 🗂️ Structure

```
e-alpha/
├── app/                        # Écrans (Expo Router file-based)
│   ├── (tabs)/                 # Navigation par onglets
│   ├── _layout.tsx             # Root layout
│   ├── index.tsx               # Redirection selon état (onboarding / login / tabs)
│   ├── onboarding.tsx          # Onboarding scolaire
│   ├── login.tsx               # Connexion
│   ├── centres.tsx             # Centres d'examen
│   ├── course/[id].tsx         # Détail d'un cours
│   ├── lesson/[id].tsx         # Détail d'une leçon
│   ├── history.tsx             # Historique des corrections
│   ├── notifications.tsx       # Centre de notifications
│   └── settings.tsx            # Paramètres
├── src/
│   ├── components/             # Composants réutilisables
│   ├── constants/              # theme.ts, config
│   ├── contexts/               # UserContext, ThemeContext…
│   ├── hooks/                  # Hooks personnalisés
│   ├── lib/                    # Client Supabase, utils
│   ├── services/               # appService, authService, courseService, userService
│   └── types/                  # Types TypeScript
├── supabase/
│   ├── schema.sql              # Schéma SQL complet
│   └── seed.sql                # Jeu de données de test
├── docs/                       # Maquettes UI, spécifications
├── assets/                     # Icônes, splash
├── app.json                    # Configuration Expo
├── tailwind.config.js
└── tsconfig.json
```

## 🤝 Contribuer

Contributions bienvenues : nouveaux cours, corrections de contenu, optimisations perf, accessibilité, tests. Voir [CONTRIBUTING.md](CONTRIBUTING.md) pour le workflow.

## 📄 Licence

Code sous licence **MIT** — voir [LICENSE](LICENSE).

> ⚠️ **La licence MIT couvre le code**. Elle **ne couvre pas** :
> - les **contenus pédagogiques** (cours, exercices, annales) qui peuvent appartenir à leurs auteurs ;
> - le nom **Alpha E-Learning** et l'identité visuelle associée ;
> - les **données élèves** hébergées sur Supabase (RGPD / conformité locale à la charge de l'exploitant).

---

## 🇬🇧 English

### About

**Alpha E-Learning** is a **mobile app** for middle- and high-school students in **Yaoundé** (and elsewhere in Cameroon). It brings courses, chapters, lessons, past-paper corrections and a daily-challenge system in a format designed for a low-end phone, on low bandwidth, with frequent connectivity drops.

### Features

- 🏫 **School onboarding** — choose your school (middle/high), class, exam center
- 📚 **Course catalog** — courses structured into chapters, then lessons
- 📖 **Lesson content** — text, images, videos, embedded exercises
- 📊 **Progress tracking** — percentage per course, chapter, lesson
- 📝 **Past-paper corrections** — upload your paper, correction history, detailed feedback
- 🎯 **Daily challenges & ranking** — micro-challenges with a leaderboard
- 🔔 **Notifications** — lesson reminders, deadlines
- 📴 **Persistent session** — silent reconnection after app relaunch

### Tech stack

Same as the French section — **React Native 0.83**, **Expo SDK 55**, **Expo Router 5**, **TypeScript 5.9**, **NativeWind 4.2** + **Tailwind CSS 3.4**, **Supabase JS 2.99**, **Reanimated 4**, **AsyncStorage**, **Expo Image Picker / File System / Document Picker**.

### Install

```bash
git clone https://github.com/ubf-hunter/e-alpha.git
cd e-alpha
npm install
```

Create a `.env` file (or set the Expo public variables) with:

```env
EXPO_PUBLIC_SUPABASE_URL=...
EXPO_PUBLIC_SUPABASE_ANON_KEY=...
```

Then:

```bash
npx expo start
```

Scan the QR code with **Expo Go** on Android/iOS.

### Supabase database

The SQL schema is versioned under `supabase/schema.sql`, with a seed dataset in `supabase/seed.sql`.

To init a Supabase project:

1. Create a project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** and run `supabase/schema.sql` then `supabase/seed.sql`.
3. Fill `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY` in your `.env`.

Main tables: `schools`, `courses`, `chapters`, `lessons`, `lesson_contents`, `user_profiles`, `user_progress`, `corrections`, `correction_history`, `daily_challenges`, `challenge_completions`, `notifications`.

### Contributing

Contributions welcome: new courses, content fixes, perf improvements, accessibility, tests. See [CONTRIBUTING.md](CONTRIBUTING.md) for the workflow.

### License

Code under the **MIT License** — see [LICENSE](LICENSE).

> ⚠️ **The MIT license covers the code**. It **does not cover**:
> - the **pedagogical content** (courses, exercises, past papers) which may belong to its authors;
> - the **Alpha E-Learning** name and associated visual identity;
> - the **student data** hosted on Supabase (GDPR / local compliance are the operator's responsibility).

---

<div align="center">

Built by **Béni Uwayo** · [@ubf-hunter](https://github.com/ubf-hunter) · Yaoundé, Cameroun 🇨🇲

</div>
