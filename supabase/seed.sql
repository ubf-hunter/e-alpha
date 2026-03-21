-- ============================================
-- Alpha E-Learning - Test Data
-- Run this AFTER schema.sql in Supabase SQL Editor
-- ============================================

-- ============================================
-- SCHOOLS (Colleges et Lycees de Yaounde)
-- ============================================
INSERT INTO schools (name, type) VALUES
  -- Lycees publics
  ('Lycee General Leclerc', 'lycee'),
  ('Lycee de la Cite Verte', 'lycee'),
  ('Lycee Bilingue d''Etoug-Ebe', 'lycee'),
  ('Lycee de Nkol-Eton', 'lycee'),
  ('Lycee de Ngoa-Ekelle', 'lycee'),
  ('Lycee de Biyem-Assi', 'lycee'),
  ('Lycee de Mendong', 'lycee'),
  ('Lycee d''Ekounou', 'lycee'),
  ('Lycee de Tsinga', 'lycee'),
  ('Lycee Bilingue de Yaounde', 'lycee'),
  ('Lycee d''Elig-Essono', 'lycee'),
  ('Lycee de Nkolbisson', 'lycee'),
  ('Lycee d''Emana', 'lycee'),
  ('Lycee de Mfou', 'lycee'),
  ('Lycee Technique de Nkolbisson', 'lycee'),
  ('Lycee Technique d''Ekounou', 'lycee'),
  -- Lycees prives
  ('Lycee Classique de Nkolbisson', 'lycee'),
  ('College Vogt', 'lycee'),
  ('Institut Samba', 'lycee'),
  -- Colleges publics
  ('CES de Melen', 'college'),
  ('CES de Nkol-Eton', 'college'),
  ('CES de Biyem-Assi', 'college'),
  ('CES d''Etoug-Ebe', 'college'),
  ('CES de Tsinga', 'college'),
  ('CES d''Ekounou', 'college'),
  ('CETIC de Melen', 'college'),
  -- Colleges prives
  ('College de la Retraite', 'college'),
  ('College Jean Tabi', 'college'),
  ('College Adventiste de Yaounde', 'college'),
  ('College La Salle', 'college'),
  ('College Polyvalent Bafut', 'college'),
  ('College Franqois-Xavier Vogt', 'college'),
  ('College Libermann', 'college'),
  ('College Mongo Beti', 'college'),
  ('Institut Polyvalent Papa Monthe', 'college');

-- ============================================
-- COURSES
-- ============================================
INSERT INTO courses (id, title, icon, color, total_chapters, position) VALUES
  ('maths', 'Mathematiques', 'calculator', '#3b82f6', 4, 1),
  ('physique', 'Physique', 'flash', '#ef4444', 3, 2),
  ('chimie', 'Chimie', 'flask', '#22c55e', 2, 3),
  ('biologie', 'Biologie', 'leaf', '#8b5cf6', 1, 4),
  ('francais', 'Francais', 'book', '#f59e0b', 2, 5),
  ('anglais', 'Anglais', 'globe', '#06b6d4', 1, 6);

-- ============================================
-- CHAPTERS
-- ============================================
-- Maths chapters
INSERT INTO chapters (id, course_id, title, position, total_lessons) VALUES
  ('maths-ch1', 'maths', 'Ensembles et logique', 1, 5),
  ('maths-ch2', 'maths', 'Nombres complexes', 2, 4),
  ('maths-ch3', 'maths', 'Suites numeriques', 3, 6),
  ('maths-ch4', 'maths', 'Fonctions', 4, 5);

-- Physique chapters
INSERT INTO chapters (id, course_id, title, position, total_lessons) VALUES
  ('physique-ch1', 'physique', 'Mecanique du point', 1, 4),
  ('physique-ch2', 'physique', 'Electrostatique', 2, 3),
  ('physique-ch3', 'physique', 'Optique geometrique', 3, 3);

-- Chimie chapters
INSERT INTO chapters (id, course_id, title, position, total_lessons) VALUES
  ('chimie-ch1', 'chimie', 'Structure de l''atome', 1, 3),
  ('chimie-ch2', 'chimie', 'Liaisons chimiques', 2, 3);

-- Biologie chapters
INSERT INTO chapters (id, course_id, title, position, total_lessons) VALUES
  ('biologie-ch1', 'biologie', 'La cellule', 1, 4);

-- Francais chapters
INSERT INTO chapters (id, course_id, title, position, total_lessons) VALUES
  ('francais-ch1', 'francais', 'Methodologie de la dissertation', 1, 4),
  ('francais-ch2', 'francais', 'Le commentaire compose', 2, 3);

-- Anglais chapters
INSERT INTO chapters (id, course_id, title, position, total_lessons) VALUES
  ('anglais-ch1', 'anglais', 'Grammar Review', 1, 4);

-- ============================================
-- LESSONS
-- ============================================
-- Maths - Ch1: Ensembles et logique
INSERT INTO lessons (id, chapter_id, title, content_type, position) VALUES
  ('maths-101', 'maths-ch1', 'Introduction aux ensembles', 'text', 1),
  ('maths-102', 'maths-ch1', 'Operations sur les ensembles', 'text', 2),
  ('maths-103', 'maths-ch1', 'Logique propositionnelle', 'text', 3),
  ('maths-104', 'maths-ch1', 'Quantificateurs', 'text', 4),
  ('maths-105', 'maths-ch1', 'Exercices recapitulatifs', 'quiz', 5);

-- Maths - Ch2: Nombres complexes
INSERT INTO lessons (id, chapter_id, title, content_type, position) VALUES
  ('maths-201', 'maths-ch2', 'Forme algebrique', 'text', 1),
  ('maths-202', 'maths-ch2', 'Forme trigonometrique', 'text', 2),
  ('maths-203', 'maths-ch2', 'Forme exponentielle', 'text', 3),
  ('maths-204', 'maths-ch2', 'Applications geometriques', 'text', 4);

-- Maths - Ch3: Suites numeriques
INSERT INTO lessons (id, chapter_id, title, content_type, position) VALUES
  ('maths-301', 'maths-ch3', 'Suites arithmetiques', 'text', 1),
  ('maths-302', 'maths-ch3', 'Suites geometriques', 'text', 2),
  ('maths-303', 'maths-ch3', 'Suites recurrentes', 'text', 3),
  ('maths-304', 'maths-ch3', 'Convergence', 'text', 4),
  ('maths-305', 'maths-ch3', 'Suites adjacentes', 'text', 5),
  ('maths-306', 'maths-ch3', 'Exercices de synthese', 'quiz', 6);

-- Maths - Ch4: Fonctions
INSERT INTO lessons (id, chapter_id, title, content_type, position) VALUES
  ('maths-401', 'maths-ch4', 'Limites et continuite', 'text', 1),
  ('maths-402', 'maths-ch4', 'Derivabilite', 'text', 2),
  ('maths-403', 'maths-ch4', 'Theoremes fondamentaux', 'text', 3),
  ('maths-404', 'maths-ch4', 'Etude de fonctions', 'text', 4),
  ('maths-405', 'maths-ch4', 'Fonctions trigonometriques', 'text', 5);

-- Physique - Ch1: Mecanique du point
INSERT INTO lessons (id, chapter_id, title, content_type, position) VALUES
  ('physique-101', 'physique-ch1', 'Cinematique', 'text', 1),
  ('physique-102', 'physique-ch1', 'Dynamique', 'text', 2),
  ('physique-103', 'physique-ch1', 'Energie', 'text', 3),
  ('physique-104', 'physique-ch1', 'Oscillations', 'text', 4);

-- Physique - Ch2: Electrostatique
INSERT INTO lessons (id, chapter_id, title, content_type, position) VALUES
  ('physique-201', 'physique-ch2', 'Champ electrique', 'text', 1),
  ('physique-202', 'physique-ch2', 'Potentiel electrique', 'text', 2),
  ('physique-203', 'physique-ch2', 'Condensateurs', 'text', 3);

-- Physique - Ch3: Optique geometrique
INSERT INTO lessons (id, chapter_id, title, content_type, position) VALUES
  ('physique-301', 'physique-ch3', 'Lois de la reflexion', 'text', 1),
  ('physique-302', 'physique-ch3', 'Refraction', 'text', 2),
  ('physique-303', 'physique-ch3', 'Lentilles minces', 'text', 3);

-- Chimie - Ch1: Structure de l'atome
INSERT INTO lessons (id, chapter_id, title, content_type, position) VALUES
  ('chimie-101', 'chimie-ch1', 'Modele atomique', 'text', 1),
  ('chimie-102', 'chimie-ch1', 'Configuration electronique', 'text', 2),
  ('chimie-103', 'chimie-ch1', 'Classification periodique', 'text', 3);

-- Chimie - Ch2: Liaisons chimiques
INSERT INTO lessons (id, chapter_id, title, content_type, position) VALUES
  ('chimie-201', 'chimie-ch2', 'Liaison covalente', 'text', 1),
  ('chimie-202', 'chimie-ch2', 'Liaison ionique', 'text', 2),
  ('chimie-203', 'chimie-ch2', 'Geometrie moleculaire', 'text', 3);

-- Biologie - Ch1: La cellule
INSERT INTO lessons (id, chapter_id, title, content_type, position) VALUES
  ('biologie-101', 'biologie-ch1', 'Structure cellulaire', 'text', 1),
  ('biologie-102', 'biologie-ch1', 'Membrane plasmique', 'text', 2),
  ('biologie-103', 'biologie-ch1', 'Organites cellulaires', 'text', 3),
  ('biologie-104', 'biologie-ch1', 'Division cellulaire', 'text', 4);

-- Francais - Ch1: Methodologie de la dissertation
INSERT INTO lessons (id, chapter_id, title, content_type, position) VALUES
  ('francais-101', 'francais-ch1', 'Analyser le sujet', 'text', 1),
  ('francais-102', 'francais-ch1', 'Construire un plan', 'text', 2),
  ('francais-103', 'francais-ch1', 'Rediger l''introduction', 'text', 3),
  ('francais-104', 'francais-ch1', 'Rediger la conclusion', 'text', 4);

-- Francais - Ch2: Le commentaire compose
INSERT INTO lessons (id, chapter_id, title, content_type, position) VALUES
  ('francais-201', 'francais-ch2', 'Lecture analytique', 'text', 1),
  ('francais-202', 'francais-ch2', 'Axes de commentaire', 'text', 2),
  ('francais-203', 'francais-ch2', 'Redaction du commentaire', 'text', 3);

-- Anglais - Ch1: Grammar Review
INSERT INTO lessons (id, chapter_id, title, content_type, position) VALUES
  ('anglais-101', 'anglais-ch1', 'Tenses Overview', 'text', 1),
  ('anglais-102', 'anglais-ch1', 'Conditionals', 'text', 2),
  ('anglais-103', 'anglais-ch1', 'Passive Voice', 'text', 3),
  ('anglais-104', 'anglais-ch1', 'Reported Speech', 'text', 4);

-- ============================================
-- LESSON CONTENTS (sample for key lessons)
-- ============================================
-- Maths 101: Introduction aux ensembles
INSERT INTO lesson_contents (lesson_id, paragraph, position) VALUES
  ('maths-101', 'Un ensemble est une collection d''objets, appeles elements. On note x E pour dire que x appartient a l''ensemble E.', 1),
  ('maths-101', 'Les ensembles de nombres fondamentaux sont :
- N : nombres naturels (0, 1, 2, 3, ...)
- Z : nombres entiers relatifs
- Q : nombres rationnels
- R : nombres reels
- C : nombres complexes', 2),
  ('maths-101', 'Definition par extension : on liste tous les elements. Exemple : A = {1, 2, 3, 4, 5}', 3),
  ('maths-101', 'Definition par comprehension : on donne une propriete. Exemple : B = {x dans N | x < 6}', 4),
  ('maths-101', 'L''ensemble vide, note {}, ne contient aucun element. Il est sous-ensemble de tout ensemble.', 5),
  ('maths-101', 'Exercice : Determiner si les propositions suivantes sont vraies ou fausses :
1. 3 appartient a {1, 2, 3}
2. {} est inclus dans {a, b}
3. {1, 2} = {2, 1}', 6);

-- Maths 201: Forme algebrique
INSERT INTO lesson_contents (lesson_id, paragraph, position) VALUES
  ('maths-201', 'Un nombre complexe z s''ecrit sous forme algebrique : z = a + bi, ou a et b sont des reels et i^2 = -1.', 1),
  ('maths-201', '- a est la partie reelle de z, notee Re(z)
- b est la partie imaginaire de z, notee Im(z)', 2),
  ('maths-201', 'Le module de z est |z| = racine(a^2 + b^2). Il represente la distance du point M(a,b) a l''origine.', 3),
  ('maths-201', 'Le conjugue de z = a + bi est z_barre = a - bi. On a z * z_barre = |z|^2.', 4),
  ('maths-201', 'Operations :
- Addition : (a+bi) + (c+di) = (a+c) + (b+d)i
- Multiplication : (a+bi)(c+di) = (ac-bd) + (ad+bc)i', 5),
  ('maths-201', 'Exercice : Calculer (2+3i)(1-i) et determiner son module.', 6);

-- Maths 301: Suites arithmetiques
INSERT INTO lesson_contents (lesson_id, paragraph, position) VALUES
  ('maths-301', 'Une suite arithmetique est une suite de nombres ou chaque terme est obtenu en ajoutant une constante r (la raison) au terme precedent.', 1),
  ('maths-301', 'Definition : (Un) est arithmetique si pour tout n, U(n+1) = Un + r', 2),
  ('maths-301', 'Terme general : Un = U0 + n*r  ou  Un = Up + (n-p)*r', 3),
  ('maths-301', 'Somme des n premiers termes : Sn = n * (U1 + Un) / 2', 4),
  ('maths-301', 'Exercice : Soit une suite arithmetique de premier terme U1 = 3 et de raison r = 5. Calculer U10 et la somme des 10 premiers termes.', 5);

-- Physique 101: Cinematique
INSERT INTO lesson_contents (lesson_id, paragraph, position) VALUES
  ('physique-101', 'La cinematique est l''etude du mouvement des corps sans considerer les causes qui le produisent.', 1),
  ('physique-101', 'Position : Un point M est repere par son vecteur position OM dans un referentiel donne.', 2),
  ('physique-101', 'Vitesse : Le vecteur vitesse est la derivee du vecteur position par rapport au temps : v = dOM/dt', 3),
  ('physique-101', 'Acceleration : Le vecteur acceleration est la derivee du vecteur vitesse : a = dv/dt', 4),
  ('physique-101', 'Mouvement rectiligne uniforme (MRU) : v = constante, x(t) = x0 + v*t', 5),
  ('physique-101', 'Mouvement rectiligne uniformement varie (MRUV) : a = constante, v(t) = v0 + a*t, x(t) = x0 + v0*t + (1/2)*a*t^2', 6);

-- Chimie 101: Modele atomique
INSERT INTO lesson_contents (lesson_id, paragraph, position) VALUES
  ('chimie-101', 'L''atome est constitue d''un noyau (protons + neutrons) entoure d''un nuage electronique.', 1),
  ('chimie-101', 'Le numero atomique Z correspond au nombre de protons. Le nombre de masse A = Z + N (N = nombre de neutrons).', 2),
  ('chimie-101', 'Les isotopes sont des atomes ayant le meme Z mais un A different.', 3),
  ('chimie-101', 'Modele de Bohr : les electrons gravitent autour du noyau sur des orbites circulaires quantifiees.', 4),
  ('chimie-101', 'Exercice : L''atome de carbone a Z=6 et A=12. Combien a-t-il de protons, neutrons et electrons ?', 5);

-- Francais 101: Analyser le sujet
INSERT INTO lesson_contents (lesson_id, paragraph, position) VALUES
  ('francais-101', 'La premiere etape de la dissertation est l''analyse minutieuse du sujet. Il faut identifier les mots-cles et comprendre la consigne.', 1),
  ('francais-101', 'Les types de sujets :
- Sujet de reflexion : "Pensez-vous que..."
- Sujet de discussion : "Dans quelle mesure..."
- Sujet d''analyse : "Commentez cette affirmation..."', 2),
  ('francais-101', 'Methode d''analyse :
1. Souligner les mots-cles
2. Definir chaque terme important
3. Reformuler le sujet avec vos propres mots
4. Identifier la problematique', 3),
  ('francais-101', 'La problematique est la question centrale a laquelle votre dissertation va repondre. Elle doit etre formulee clairement.', 4),
  ('francais-101', 'Exercice : Analysez le sujet suivant : "La litterature peut-elle changer le monde ?"', 5);

-- ============================================
-- EXAM CENTERS
-- ============================================
INSERT INTO exam_centers (name, address, phone, capacity, status, type) VALUES
  ('ENSP Yaounde', 'Avenue Germaine Ahidjo, Yaounde', '+237 222 23 45 67', 500, 'actif', 'principal'),
  ('Universite de Douala', 'Rue de l''Universite, Douala', '+237 233 40 50 60', 350, 'actif', 'secondaire'),
  ('IUT Bandjoun', 'Campus de Bandjoun, Ouest', '+237 244 12 34 56', 200, 'actif', 'secondaire'),
  ('ENSET Bambili', 'Campus de Bambili, Nord-Ouest', '+237 233 36 28 90', 250, 'actif', 'principal'),
  ('Universite de Ngaoundere', 'Campus de Dang, Adamaoua', '+237 222 25 10 08', 180, 'actif', 'secondaire');

-- ============================================
-- TEST USER PROFILES (for leaderboard)
-- ============================================
INSERT INTO user_profiles (device_id, display_name, total_points, current_streak, level, level_progress) VALUES
  ('test-user-1', 'Sarah M.', 5200, 15, 'Expert', 80),
  ('test-user-2', 'Jean P.', 4800, 10, 'Avance', 90),
  ('test-user-3', 'Marie K.', 4500, 8, 'Avance', 70),
  ('test-user-4', 'Paul D.', 3200, 5, 'Intermediaire', 60),
  ('test-user-5', 'Amina B.', 2800, 7, 'Intermediaire', 40),
  ('test-user-6', 'Eric T.', 2100, 3, 'Preparationnaire', 85),
  ('test-user-7', 'Claire N.', 1800, 2, 'Preparationnaire', 50),
  ('test-user-8', 'David M.', 1200, 1, 'Debutant', 30);

-- ============================================
-- TEST CORRECTION HISTORY (for test-user-1)
-- ============================================
INSERT INTO correction_history (device_id, exam_title, score_obtained, score_total, appreciation, created_at) VALUES
  ('test-user-1', 'Maths ENSP 2023', 14, 20, 'Bon travail', now() - interval '2 days'),
  ('test-user-1', 'Physique ENSP 2023', 11, 20, 'Peut mieux faire', now() - interval '5 days'),
  ('test-user-1', 'Chimie ENSP 2022', 16, 20, 'Tres bien', now() - interval '10 days'),
  ('test-user-1', 'Biologie ENSP 2023', 8, 20, 'Insuffisant', now() - interval '15 days'),
  ('test-user-1', 'Francais ENSP 2022', 13, 20, 'Assez bien', now() - interval '20 days');

-- ============================================
-- TEST NOTIFICATIONS (global)
-- ============================================
INSERT INTO notifications (device_id, icon, icon_color, title, description, type, read, created_at) VALUES
  (NULL, 'trophy', '#f59e0b', 'Nouveau succes !', 'Tu as complete 10 lecons. Continue comme ca !', 'achievement', false, now() - interval '1 hour'),
  (NULL, 'flame', '#ef4444', 'Defi du jour', 'Complete 3 exercices de physique pour gagner 50 points', 'challenge', false, now() - interval '3 hours'),
  (NULL, 'checkmark-circle', '#22c55e', 'Correction terminee', 'Ta copie de Maths ENSP 2023 a ete corrigee : 14/20', 'correction', true, now() - interval '1 day'),
  (NULL, 'book', '#3b82f6', 'Nouveau cours disponible', 'Le chapitre "Suites numeriques" est maintenant disponible', 'course', false, now() - interval '2 days'),
  (NULL, 'trending-up', '#8b5cf6', 'Classement mis a jour', 'Tu es passe de la 5eme a la 4eme place !', 'ranking', true, now() - interval '3 days'),
  (NULL, 'time', '#06b6d4', 'Rappel', 'N''oublie pas de reviser tes lecons quotidiennes', 'reminder', false, now() - interval '5 days');

-- ============================================
-- TEST USER PROGRESS (simulate some completions for test-user-1)
-- ============================================
INSERT INTO user_progress (device_id, lesson_id, completed, completed_at) VALUES
  -- Maths Ch1: all completed
  ('test-user-1', 'maths-101', true, now() - interval '30 days'),
  ('test-user-1', 'maths-102', true, now() - interval '28 days'),
  ('test-user-1', 'maths-103', true, now() - interval '26 days'),
  ('test-user-1', 'maths-104', true, now() - interval '24 days'),
  ('test-user-1', 'maths-105', true, now() - interval '22 days'),
  -- Maths Ch2: 2 completed
  ('test-user-1', 'maths-201', true, now() - interval '20 days'),
  ('test-user-1', 'maths-202', true, now() - interval '18 days'),
  -- Physique Ch1: 3 completed
  ('test-user-1', 'physique-101', true, now() - interval '15 days'),
  ('test-user-1', 'physique-102', true, now() - interval '13 days'),
  ('test-user-1', 'physique-103', true, now() - interval '11 days'),
  -- Chimie Ch1: 1 completed
  ('test-user-1', 'chimie-101', true, now() - interval '8 days'),
  -- Francais Ch1: all completed
  ('test-user-1', 'francais-101', true, now() - interval '35 days'),
  ('test-user-1', 'francais-102', true, now() - interval '33 days'),
  ('test-user-1', 'francais-103', true, now() - interval '31 days'),
  ('test-user-1', 'francais-104', true, now() - interval '29 days'),
  -- Francais Ch2: 1 completed
  ('test-user-1', 'francais-201', true, now() - interval '27 days'),
  -- Recent progress for weekly summary (last 7 days)
  ('test-user-1', 'maths-203', true, now() - interval '1 day'),
  ('test-user-1', 'maths-204', true, now() - interval '1 day'),
  ('test-user-1', 'physique-104', true, now() - interval '2 days'),
  ('test-user-1', 'chimie-102', true, now() - interval '3 days'),
  ('test-user-1', 'chimie-103', true, now() - interval '3 days'),
  ('test-user-1', 'physique-201', true, now() - interval '5 days'),
  ('test-user-1', 'maths-301', true, now());

-- ============================================
-- DAILY CHALLENGES
-- ============================================
INSERT INTO daily_challenges (date, description_fr, description_en, challenge_type, target_count, reward_points) VALUES
  (CURRENT_DATE - 2, 'Complete 2 lecons de maths', 'Complete 2 math lessons', 'lessons', 2, 30),
  (CURRENT_DATE - 1, 'Termine 3 lecons aujourd''hui', 'Complete 3 lessons today', 'lessons', 3, 50),
  (CURRENT_DATE, 'Complete 3 lecons aujourd''hui', 'Complete 3 lessons today', 'lessons', 3, 50),
  (CURRENT_DATE + 1, 'Fais 2 quiz de chimie', 'Do 2 chemistry quizzes', 'quizzes', 2, 40);

-- Challenge completion for test-user-1 (today's challenge: 2 of 3 done)
INSERT INTO challenge_completions (device_id, challenge_id, current_count, completed)
SELECT 'test-user-1', id, 2, false FROM daily_challenges WHERE date = CURRENT_DATE;
