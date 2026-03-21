import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Language = "fr" | "en";

interface Translations {
  [key: string]: string;
}

const fr: Translations = {
  welcome: "Bienvenue !",
  selectLanguage: "Sélectionner votre langue",
  discoverApp: "Découvrez Alpha",
  discoverDesc:
    "Préparez vos concours avec des cours interactifs et une correction IA intelligente.",
  whatsYourName: "Comment vous appelez-vous ?",
  namePlaceholder: "Votre prénom",
  start: "Commencer",
  next: "Suivant",
  hi: "Hi",
  readyToConquer: "Prêt à conquérir l'ENSP ?",
  days: "jours",
  points: "aPoints",
  preparatory: "Préparationnaire",
  lessonsOf: "sur",
  lessons: "leçons",
  completed: "terminé",
  exploreTopics: "Explore Topics",
  seeAll: "See all",
  courses: "Cours",
  exams: "Épreuves",
  ranking: "Classement",
  centers: "Centres",
  newMember: "Nouveau Membre",
  dailyChallenge: "Défi du jour",
  achieved: "achevés",
  yourWeek: "Ta semaine",
  home: "Accueil",
  profile: "Profil",
  rank: "Rang",
  // Correction
  aiCorrection: "Correction IA",
  uploadExam: "Télécharger le sujet (PDF)",
  uploadCopies: "Photos de vos copies",
  addImages: "Ajouter des images",
  takePhoto: "Prendre une photo",
  chooseFromGallery: "Choisir depuis la galerie",
  submit: "Soumettre pour correction",
  correcting: "Correction en cours...",
  correctionDone: "Correction terminée !",
  downloadPdf: "Télécharger le PDF",
  score: "Note",
  appreciation: "Appréciation",
  details: "Détails",
  strengths: "Points forts",
  improvements: "Points à améliorer",
  revisionAdvice: "Conseils de révision",
  noExamSelected: "Aucun sujet sélectionné",
  noImagesSelected: "Aucune copie ajoutée",
  selectExamFirst: "Veuillez d'abord sélectionner un sujet d'examen",
  skip: "Passer",
  searchCourses: "Rechercher un cours...",
  // Pages manquantes
  notifications: "Notifications",
  settings: "Paramètres",
  correctionHistory: "Historique",
  examCenters: "Centres d'examen",
  chapter: "Chapitre",
  lesson: "Leçon",
  markComplete: "Marquer comme terminé",
  previous: "Précédent",
  continueText: "Continuer",
  resetProgress: "Réinitialiser la progression",
  deleteData: "Supprimer mes données",
  appVersion: "Version de l'app",
  noNotifications: "Aucune notification",
  location: "Localisation",
  about: "À propos",
  help: "Aide",
  shareApp: "Partager l'app",
  language: "Langue",
  notificationsEnabled: "Notifications activées",
  lessonsCount: "leçons",
  completedCount: "terminées",
  back: "Retour",
  newCorrection: "Nouvelle correction",
  viewHistory: "Voir l'historique",
  memberSubtitle: "Commence ton parcours de préparation aux concours",
  memberCta: "Commencer",
  startLearning: "Commence à apprendre",
  noCourseYet: "Tu n'as pas encore commencé de cours",
  noChallenge: "Pas de défi aujourd'hui",
  // Auth
  createAccount: "Créer mon compte",
  fullName: "Nom complet",
  fullNamePlaceholder: "Ex: Jean Dupont",
  username: "Pseudo",
  usernamePlaceholder: "Ex: jean_dupont",
  password: "Mot de passe",
  passwordPlaceholder: "Minimum 6 caractères",
  confirmPassword: "Confirmer le mot de passe",
  selectSchool: "Sélectionner ton école",
  searchSchool: "Rechercher une école...",
  alreadyAccount: "Déjà un compte ?",
  login: "Se connecter",
  noAccount: "Pas de compte ?",
  signUp: "S'inscrire",
  loginTitle: "Connexion",
  loginSubtitle: "Connecte-toi pour retrouver ta progression",
  errorUsernameTaken: "Ce pseudo est déjà pris",
  errorInvalidCredentials: "Pseudo ou mot de passe incorrect",
  errorPasswordMismatch: "Les mots de passe ne correspondent pas",
  errorPasswordTooShort: "Le mot de passe doit faire au moins 6 caractères",
  errorFillAllFields: "Remplis tous les champs",
  errorSelectSchool: "Sélectionne ton école",
  logout: "Se déconnecter",
  lycees: "Lycées",
  colleges: "Collèges",
};

const en: Translations = {
  welcome: "Welcome!",
  selectLanguage: "Select your language",
  discoverApp: "Discover Alpha",
  discoverDesc:
    "Prepare for your exams with interactive courses and smart AI correction.",
  whatsYourName: "What's your name?",
  namePlaceholder: "Your first name",
  start: "Start",
  next: "Next",
  hi: "Hi",
  readyToConquer: "Ready to conquer ENSP?",
  days: "days",
  points: "aPoints",
  preparatory: "Preparatory",
  lessonsOf: "of",
  lessons: "lessons",
  completed: "completed",
  exploreTopics: "Explore Topics",
  seeAll: "See all",
  courses: "Courses",
  exams: "Exams",
  ranking: "Ranking",
  centers: "Centers",
  newMember: "New Member",
  dailyChallenge: "Daily Challenge",
  achieved: "achieved",
  yourWeek: "Your week",
  home: "Home",
  profile: "Profile",
  rank: "Rank",
  // Correction
  aiCorrection: "AI Correction",
  uploadExam: "Upload exam (PDF)",
  uploadCopies: "Photos of your papers",
  addImages: "Add images",
  takePhoto: "Take a photo",
  chooseFromGallery: "Choose from gallery",
  submit: "Submit for correction",
  correcting: "Correcting...",
  correctionDone: "Correction complete!",
  downloadPdf: "Download PDF",
  score: "Score",
  appreciation: "Appreciation",
  details: "Details",
  strengths: "Strengths",
  improvements: "Areas for improvement",
  revisionAdvice: "Revision advice",
  noExamSelected: "No exam selected",
  noImagesSelected: "No papers added",
  selectExamFirst: "Please select an exam first",
  skip: "Skip",
  searchCourses: "Search a course...",
  // Missing pages
  notifications: "Notifications",
  settings: "Settings",
  correctionHistory: "History",
  examCenters: "Exam Centers",
  chapter: "Chapter",
  lesson: "Lesson",
  markComplete: "Mark as complete",
  previous: "Previous",
  continueText: "Continue",
  resetProgress: "Reset progress",
  deleteData: "Delete my data",
  appVersion: "App version",
  noNotifications: "No notifications",
  location: "Location",
  about: "About",
  help: "Help",
  shareApp: "Share the app",
  language: "Language",
  notificationsEnabled: "Notifications enabled",
  lessonsCount: "lessons",
  completedCount: "completed",
  back: "Back",
  newCorrection: "New correction",
  viewHistory: "View history",
  memberSubtitle: "Start your exam preparation journey",
  memberCta: "Get Started",
  startLearning: "Start learning",
  noCourseYet: "You haven't started any course yet",
  noChallenge: "No challenge today",
  // Auth
  createAccount: "Create my account",
  fullName: "Full name",
  fullNamePlaceholder: "Ex: John Smith",
  username: "Username",
  usernamePlaceholder: "Ex: john_smith",
  password: "Password",
  passwordPlaceholder: "Minimum 6 characters",
  confirmPassword: "Confirm password",
  selectSchool: "Select your school",
  searchSchool: "Search a school...",
  alreadyAccount: "Already have an account?",
  login: "Log in",
  noAccount: "Don't have an account?",
  signUp: "Sign up",
  loginTitle: "Login",
  loginSubtitle: "Log in to find your progress",
  errorUsernameTaken: "This username is already taken",
  errorInvalidCredentials: "Wrong username or password",
  errorPasswordMismatch: "Passwords don't match",
  errorPasswordTooShort: "Password must be at least 6 characters",
  errorFillAllFields: "Fill in all fields",
  errorSelectSchool: "Select your school",
  logout: "Log out",
  lycees: "High Schools",
  colleges: "Middle Schools",
};

const translations: Record<Language, Translations> = { fr, en };

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  language: "fr",
  setLanguage: () => {},
  t: (key) => key,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("fr");

  useEffect(() => {
    AsyncStorage.getItem("alpha_language").then((lang) => {
      if (lang === "fr" || lang === "en") {
        setLanguageState(lang);
      }
    });
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    AsyncStorage.setItem("alpha_language", lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
