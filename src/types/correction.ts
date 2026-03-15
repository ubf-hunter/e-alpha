export interface HealthResponse {
  status: string;
  services: {
    vision_api: string;
    gemini_api: string;
  };
  model: string;
  timestamp: string;
}

export interface CorrectionRequest {
  examPdf: { uri: string; name: string; type: string };
  studentImages: Array<{ uri: string; name: string; type: string }>;
}

export interface QuestionDetail {
  numero: number;
  titre: string;
  points_obtenus: number;
  points_max: number;
  statut: "correct" | "partiel" | "incorrect";
  commentaire: string;
  erreurs: string[];
  points_positifs: string[];
}

export interface CorrectionResult {
  note_totale: string;
  appreciation: string;
  commentaire_general: string;
  points_forts: string[];
  points_amelioration: string[];
  conseils_revision: string[];
  details_questions: QuestionDetail[];
}

export interface CorrectionHistory {
  id: string;
  device_id: string;
  exam_title: string;
  score_obtained: number;
  score_total: number;
  appreciation: string;
  pdf_url: string;
  created_at: string;
}
