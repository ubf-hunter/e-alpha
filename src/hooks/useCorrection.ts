import { useState } from "react";
import { submitCorrection, checkHealth } from "../lib/correction-api";

type CorrectionStatus = "idle" | "checking" | "uploading" | "correcting" | "done" | "error";

interface FileInfo {
  uri: string;
  name: string;
  type: string;
}

interface UseCorrectionReturn {
  status: CorrectionStatus;
  error: string | null;
  resultBlob: Blob | null;
  submitForCorrection: (examPdf: FileInfo, images: FileInfo[]) => Promise<void>;
  reset: () => void;
}

export function useCorrection(): UseCorrectionReturn {
  const [status, setStatus] = useState<CorrectionStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);

  async function submitForCorrection(examPdf: FileInfo, images: FileInfo[]) {
    try {
      setError(null);
      setStatus("checking");

      // Check API health first
      const health = await checkHealth();
      if (health.status !== "ok") {
        throw new Error("Le service de correction n'est pas disponible actuellement.");
      }

      setStatus("uploading");

      // Small delay for UX
      await new Promise((r) => setTimeout(r, 500));

      setStatus("correcting");

      // Submit for correction
      const blob = await submitCorrection(examPdf, images);
      setResultBlob(blob);
      setStatus("done");
    } catch (err: any) {
      setError(err.message || "Une erreur est survenue");
      setStatus("error");
    }
  }

  function reset() {
    setStatus("idle");
    setError(null);
    setResultBlob(null);
  }

  return { status, error, resultBlob, submitForCorrection, reset };
}
