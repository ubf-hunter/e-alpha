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
