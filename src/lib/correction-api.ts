import type { HealthResponse } from "../types/correction";

const API_BASE =
  process.env.EXPO_PUBLIC_CORRECTION_API_URL ||
  "https://stevesoft-scarface-correcteur-copie.hf.space";

export async function checkHealth(): Promise<HealthResponse> {
  const response = await fetch(`${API_BASE}/health`);
  if (!response.ok) {
    throw new Error(`Service indisponible (${response.status})`);
  }
  return response.json();
}

export async function submitCorrection(
  examPdf: { uri: string; name: string; type: string },
  studentImages: Array<{ uri: string; name: string; type: string }>
): Promise<Blob> {
  const formData = new FormData();

  // Add exam PDF
  formData.append("epreuve_pdf", {
    uri: examPdf.uri,
    name: examPdf.name,
    type: examPdf.type || "application/pdf",
  } as any);

  // Add student paper images
  for (const image of studentImages) {
    formData.append("images_copie", {
      uri: image.uri,
      name: image.name,
      type: image.type || "image/jpeg",
    } as any);
  }

  const response = await fetch(`${API_BASE}/corriger`, {
    method: "POST",
    body: formData,
    headers: {
      Accept: "application/pdf",
    },
  });

  if (!response.ok) {
    let errorMessage = `Erreur ${response.status}`;
    try {
      const errorData = await response.json();
      errorMessage = errorData.detail || errorData.message || errorMessage;
    } catch {
      // Response wasn't JSON
    }
    throw new Error(errorMessage);
  }

  return response.blob();
}
