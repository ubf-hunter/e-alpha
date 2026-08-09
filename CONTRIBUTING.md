# Politique d'utilisation & Guide de contribution

> **English version below** — see [Usage Policy & Contribution Guide](#usage-policy--contribution-guide).

Merci de l'intérêt que vous portez à **Alpha E-Learning**. Ce document réunit les règles d'utilisation du projet et la marche à suivre pour y contribuer.

---

## 1. Politique d'utilisation

### 1.1 Licence

Le **code source** de ce dépôt est distribué sous **licence MIT** — voir [LICENSE](LICENSE). Vous pouvez :

- l'utiliser à des fins personnelles ou commerciales ;
- le modifier, le forker, le redistribuer ;
- l'intégrer à d'autres projets ouverts ou propriétaires.

À condition de conserver la mention de copyright et le texte de la licence dans toute redistribution du code source.

### 1.2 Ce que la MIT NE couvre PAS

- Les **contenus pédagogiques** (cours, exercices, annales corrigées) éventuellement présents dans un jeu de données ou hébergés côté serveur peuvent appartenir à leurs auteurs (enseignants, éditeurs).
- Le nom **Alpha E-Learning** et l'identité visuelle associée restent la propriété de Béni Uwayo.
- Les **données élèves** stockées sur Supabase relèvent de la conformité RGPD / lois locales sur la protection des données — c'est la responsabilité de l'exploitant, pas du fournisseur du code.

### 1.3 Données personnelles et mineurs

⚠️ **Point d'attention particulier** : l'application cible des **collégiens et lycéens**, souvent **mineurs**. Toute personne déployant ce code en production doit :

- obtenir le **consentement parental** conformément à la loi applicable (au Cameroun comme ailleurs) ;
- minimiser la collecte de données personnelles ;
- prévoir un mécanisme d'export et de suppression des données à la demande de l'élève ou du parent ;
- sécuriser le stockage des copies téléversées (elles peuvent contenir des noms, écritures, images identifiables).

### 1.4 Absence de garantie

Le logiciel est fourni **« tel quel »**, sans garantie d'aucune sorte.

### 1.5 Signalement de vulnérabilité

Pour toute faille de sécurité (accès non-autorisé à des données élèves, contournement d'authentification, injection…), contactez directement l'auteur — **ne créez pas d'issue publique**.

---

## 2. Guide de contribution

### 2.1 Types de contributions bienvenues

- 🐛 **Correctifs** — bugs UI, erreurs de navigation, régressions
- ♿ **Accessibilité** — VoiceOver / TalkBack, contraste, tailles de police, navigation clavier
- 🧪 **Tests** — le projet manque de tests automatisés, toute contribution est précieuse
- ⚡ **Performance** — le contexte cible est un téléphone bas-de-gamme sur réseau lent
- 📚 **Documentation** — guides utilisateur, tutoriels d'onboarding
- 🎨 **UI/UX** — micro-interactions, animations Reanimated, thèmes
- 🌍 **Internationalisation** — le projet est en français, une base i18n serait bienvenue

### 2.2 Avant de commencer

- **Ouvrez une issue** avant de vous lancer sur une modification importante.
- **Cherchez dans les issues existantes** pour vérifier que le sujet n'est pas déjà traité.

### 2.3 Workflow

1. **Forkez** le dépôt.
2. Créez une **branche dédiée** :
   ```bash
   git checkout -b feat/nom-court
   ```
   - `feat/…` — nouvelle fonctionnalité
   - `fix/…` — correctif
   - `docs/…` — documentation
   - `perf/…` — optimisation de performance
   - `db/…` — migration ou modification du schéma Supabase
3. **Committez** avec des messages clairs à l'impératif :
   ```
   feat(lesson): ajoute le suivi de temps par leçon
   fix(auth): corrige la reconnexion après perte de réseau
   db: ajoute la table challenge_streaks
   ```
4. **Poussez** votre branche et **ouvrez une pull request** vers `main`.
5. Décrivez le **contexte**, la **motivation** et la **façon de tester** dans la PR — inclure une **capture Expo Go** si la contribution touche à l'UI.

### 2.4 Style de code

- **TypeScript strict** — pas de `any` non justifié.
- **Expo Router** pour toute nouvelle route (`app/**`).
- **NativeWind** pour les styles — pas de nouveau système de style sans discussion.
- **Services** dans `src/services/` pour tout appel Supabase — pas d'appel direct depuis un écran.
- **Types** partagés dans `src/types/`, réutilisés par services + composants.
- Chaque nouveau composant réutilisable va dans `src/components/`, en PascalCase.

### 2.5 Base de données

Toute modification du schéma :

1. Doit être écrite en **SQL versionné** dans `supabase/schema.sql`.
2. Doit être accompagnée d'une mise à jour du seed (`supabase/seed.sql`) si des données de test sont concernées.
3. Doit être documentée dans la PR : quelle table, quel changement, pourquoi.

### 2.6 Code de conduite

**Respect mutuel.** Aucune forme de harcèlement, discrimination ou attaque personnelle ne sera tolérée dans les issues, les PR ou les discussions. Les retours doivent porter sur le code, jamais sur les personnes.

### 2.7 Contact

- **Auteur** : Béni Uwayo — [@ubf-hunter](https://github.com/ubf-hunter)
- **Issues** : [github.com/ubf-hunter/e-alpha/issues](https://github.com/ubf-hunter/e-alpha/issues)

---

# Usage Policy & Contribution Guide

Thanks for your interest in **Alpha E-Learning**. This document brings together the usage rules and the steps to follow to contribute.

---

## 1. Usage Policy

### 1.1 License

The **source code** in this repository is distributed under the **MIT License** — see [LICENSE](LICENSE). You may:

- use it for personal or commercial purposes;
- modify, fork, redistribute it;
- integrate it into other open or proprietary projects.

Provided you keep the copyright notice and license text in any source code redistribution.

### 1.2 What MIT does NOT cover

- **Pedagogical content** (courses, exercises, corrected past papers) potentially bundled in a dataset or hosted server-side may belong to its authors (teachers, publishers).
- The **Alpha E-Learning** name and associated visual identity remain the property of Béni Uwayo.
- **Student data** stored in Supabase is subject to GDPR / local data protection laws — that's the operator's responsibility, not the code provider's.

### 1.3 Personal data and minors

⚠️ **Special attention point**: the app targets **middle- and high-school students**, often **minors**. Anyone deploying this code in production must:

- obtain **parental consent** as required by applicable law (in Cameroon and elsewhere);
- minimize personal-data collection;
- provide a mechanism to export and delete data on request from the student or parent;
- secure the storage of uploaded papers (they may contain identifiable names, handwriting, images).

### 1.4 No warranty

The software is provided **"as is"**, without warranty of any kind.

### 1.5 Reporting a vulnerability

For any security flaw (unauthorized access to student data, authentication bypass, injection…), contact the author directly — **do not open a public issue**.

---

## 2. Contribution Guide

### 2.1 Welcome contribution types

- 🐛 **Fixes** — UI bugs, navigation errors, regressions
- ♿ **Accessibility** — VoiceOver / TalkBack, contrast, font sizes, keyboard navigation
- 🧪 **Tests** — the project lacks automated tests, any contribution is valuable
- ⚡ **Performance** — the target context is a low-end phone on a slow network
- 📚 **Documentation** — user guides, onboarding tutorials
- 🎨 **UI/UX** — micro-interactions, Reanimated animations, themes
- 🌍 **Internationalization** — the project is in French, an i18n foundation would be welcome

### 2.2 Before you start

- **Open an issue** before starting significant work.
- **Search existing issues** to check the topic isn't already covered.

### 2.3 Workflow

1. **Fork** the repository.
2. Create a **dedicated branch**:
   ```bash
   git checkout -b feat/short-name
   ```
   - `feat/…` — new feature
   - `fix/…` — bug fix
   - `docs/…` — documentation
   - `perf/…` — performance optimization
   - `db/…` — Supabase schema migration or modification
3. **Commit** with clear, imperative messages:
   ```
   feat(lesson): add per-lesson time tracking
   fix(auth): correct reconnection after network loss
   db: add challenge_streaks table
   ```
4. **Push** your branch and **open a pull request** to `main`.
5. Describe the **context**, **motivation** and **how to test** in the PR — include an **Expo Go screenshot** if the contribution touches UI.

### 2.4 Code style

- **Strict TypeScript** — no unjustified `any`.
- **Expo Router** for any new route (`app/**`).
- **NativeWind** for styles — no new styling system without discussion.
- **Services** in `src/services/` for any Supabase call — no direct call from a screen.
- **Types** shared in `src/types/`, reused by services + components.
- Each new reusable component goes in `src/components/`, PascalCase.

### 2.5 Database

Any schema modification:

1. Must be written in **versioned SQL** in `supabase/schema.sql`.
2. Must include a seed update (`supabase/seed.sql`) if test data is affected.
3. Must be documented in the PR: which table, what change, why.

### 2.6 Code of conduct

**Mutual respect.** No form of harassment, discrimination or personal attack will be tolerated in issues, PRs or discussions. Feedback must be about the code, never about individuals.

### 2.7 Contact

- **Author**: Béni Uwayo — [@ubf-hunter](https://github.com/ubf-hunter)
- **Issues**: [github.com/ubf-hunter/e-alpha/issues](https://github.com/ubf-hunter/e-alpha/issues)
