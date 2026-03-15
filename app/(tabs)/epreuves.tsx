import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import * as DocumentPicker from "expo-document-picker";
import * as ImagePicker from "expo-image-picker";
import * as FileSystem from "expo-file-system";
import { COLORS } from "../../src/constants/theme";
import { useLanguage } from "../../src/contexts/LanguageContext";
import { useCorrection } from "../../src/hooks/useCorrection";
import { LoadingSpinner } from "../../src/components/common/LoadingSpinner";
import { ProgressBar } from "../../src/components/common/ProgressBar";

interface FileInfo {
  uri: string;
  name: string;
  type: string;
}

export default function ExamsScreen() {
  const insets = useSafeAreaInsets();
  const { t } = useLanguage();
  const { status, error, resultBlob, submitForCorrection, reset } =
    useCorrection();

  const [examPdf, setExamPdf] = useState<FileInfo | null>(null);
  const [studentImages, setStudentImages] = useState<FileInfo[]>([]);

  // Pick exam PDF
  const pickExamPdf = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "application/pdf",
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        setExamPdf({
          uri: asset.uri,
          name: asset.name,
          type: asset.mimeType || "application/pdf",
        });
      }
    } catch (err) {
      Alert.alert("Erreur", "Impossible de sélectionner le fichier PDF.");
    }
  };

  // Pick images from gallery
  const pickImages = async () => {
    try {
      const { status: permStatus } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (permStatus !== "granted") {
        Alert.alert(
          "Permission requise",
          "Veuillez autoriser l'accès à la galerie."
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsMultipleSelection: true,
        quality: 0.8,
        selectionLimit: 30 - studentImages.length,
      });

      if (!result.canceled && result.assets) {
        const newImages: FileInfo[] = result.assets.map((asset, index) => ({
          uri: asset.uri,
          name: asset.fileName || `copie_${studentImages.length + index + 1}.jpg`,
          type: asset.mimeType || "image/jpeg",
        }));
        setStudentImages((prev) => [...prev, ...newImages]);
      }
    } catch (err) {
      Alert.alert("Erreur", "Impossible de sélectionner les images.");
    }
  };

  // Take photo with camera
  const takePhoto = async () => {
    try {
      const { status: permStatus } =
        await ImagePicker.requestCameraPermissionsAsync();
      if (permStatus !== "granted") {
        Alert.alert(
          "Permission requise",
          "Veuillez autoriser l'accès à la caméra."
        );
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        const newImage: FileInfo = {
          uri: asset.uri,
          name:
            asset.fileName || `copie_${studentImages.length + 1}.jpg`,
          type: asset.mimeType || "image/jpeg",
        };
        setStudentImages((prev) => [...prev, newImage]);
      }
    } catch (err) {
      Alert.alert("Erreur", "Impossible de prendre la photo.");
    }
  };

  // Remove an image
  const removeImage = (index: number) => {
    setStudentImages((prev) => prev.filter((_, i) => i !== index));
  };

  // Submit for correction
  const handleSubmit = async () => {
    if (!examPdf) {
      Alert.alert("Attention", t("selectExamFirst"));
      return;
    }
    if (studentImages.length === 0) {
      Alert.alert("Attention", t("noImagesSelected"));
      return;
    }
    await submitForCorrection(examPdf, studentImages);
  };

  // Reset everything
  const handleReset = () => {
    reset();
    setExamPdf(null);
    setStudentImages([]);
  };

  // Download result (web: save blob, native: share)
  const handleDownload = async () => {
    if (!resultBlob) return;

    try {
      if (Platform.OS === "web") {
        const url = URL.createObjectURL(resultBlob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "correction_alpha.pdf";
        a.click();
        URL.revokeObjectURL(url);
      } else {
        // On native, convert blob to base64 and save
        const reader = new FileReader();
        reader.onloadend = async () => {
          const base64 = (reader.result as string).split(",")[1];
          const fileUri = FileSystem.documentDirectory + "correction_alpha.pdf";
          await FileSystem.writeAsStringAsync(fileUri, base64, {
            encoding: FileSystem.EncodingType.Base64,
          });
          Alert.alert("Succès", `PDF sauvegardé : ${fileUri}`);
        };
        reader.readAsDataURL(resultBlob);
      }
    } catch (err) {
      Alert.alert("Erreur", "Impossible de télécharger le PDF.");
    }
  };

  // LOADING / CORRECTING STATE
  if (status === "checking" || status === "uploading" || status === "correcting") {
    const messages: Record<string, string> = {
      checking: "Vérification du service...",
      uploading: "Envoi des fichiers...",
      correcting: t("correcting"),
    };

    const progressValues: Record<string, number> = {
      checking: 20,
      uploading: 50,
      correcting: 80,
    };

    return (
      <View
        style={{
          flex: 1,
          backgroundColor: COLORS.navy,
          justifyContent: "center",
          alignItems: "center",
          padding: 40,
        }}
      >
        <View
          style={{
            width: 100,
            height: 100,
            borderRadius: 50,
            backgroundColor: COLORS.orange,
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 30,
          }}
        >
          <Ionicons name="document-text" size={50} color={COLORS.white} />
        </View>
        <Text
          style={{
            fontSize: 20,
            fontWeight: "700",
            color: COLORS.white,
            textAlign: "center",
            marginBottom: 20,
          }}
        >
          {messages[status]}
        </Text>
        <View style={{ width: "100%" }}>
          <ProgressBar
            progress={progressValues[status]}
            color={COLORS.orange}
            backgroundColor={COLORS.navy700}
            height={8}
          />
        </View>
        <LoadingSpinner size="small" />
      </View>
    );
  }

  // DONE STATE
  if (status === "done") {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: COLORS.gray100,
          paddingTop: insets.top,
        }}
      >
        <View
          style={{
            backgroundColor: COLORS.navy,
            padding: 30,
            alignItems: "center",
          }}
        >
          <View
            style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: "#22c55e",
              justifyContent: "center",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <Ionicons name="checkmark" size={40} color={COLORS.white} />
          </View>
          <Text
            style={{ fontSize: 22, fontWeight: "800", color: COLORS.white }}
          >
            {t("correctionDone")}
          </Text>
        </View>

        <View style={{ padding: 20, gap: 12 }}>
          <TouchableOpacity
            onPress={handleDownload}
            style={{
              backgroundColor: COLORS.orange,
              borderRadius: 14,
              padding: 18,
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              gap: 10,
            }}
          >
            <Ionicons name="download" size={22} color={COLORS.white} />
            <Text
              style={{ fontSize: 16, fontWeight: "700", color: COLORS.white }}
            >
              {t("downloadPdf")}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleReset}
            style={{
              backgroundColor: COLORS.white,
              borderRadius: 14,
              padding: 18,
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              gap: 10,
              borderWidth: 2,
              borderColor: COLORS.navy,
            }}
          >
            <Ionicons name="refresh" size={22} color={COLORS.navy} />
            <Text
              style={{ fontSize: 16, fontWeight: "700", color: COLORS.navy }}
            >
              Nouvelle correction
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // ERROR STATE
  if (status === "error") {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: COLORS.gray100,
          justifyContent: "center",
          alignItems: "center",
          padding: 40,
        }}
      >
        <View
          style={{
            width: 80,
            height: 80,
            borderRadius: 40,
            backgroundColor: "#ef4444",
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <Ionicons name="alert" size={40} color={COLORS.white} />
        </View>
        <Text
          style={{
            fontSize: 18,
            fontWeight: "700",
            color: COLORS.navy,
            textAlign: "center",
            marginBottom: 8,
          }}
        >
          Erreur
        </Text>
        <Text
          style={{
            fontSize: 14,
            color: COLORS.gray500,
            textAlign: "center",
            marginBottom: 24,
          }}
        >
          {error}
        </Text>
        <TouchableOpacity
          onPress={handleReset}
          style={{
            backgroundColor: COLORS.orange,
            borderRadius: 12,
            paddingHorizontal: 30,
            paddingVertical: 14,
          }}
        >
          <Text style={{ fontSize: 16, fontWeight: "700", color: COLORS.white }}>
            Réessayer
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  // IDLE STATE - Main upload form
  return (
    <View style={{ flex: 1, backgroundColor: COLORS.gray100 }}>
      {/* Header */}
      <View
        style={{
          paddingTop: insets.top + 10,
          paddingHorizontal: 20,
          paddingBottom: 20,
          backgroundColor: COLORS.navy,
        }}
      >
        <Text style={{ fontSize: 24, fontWeight: "800", color: COLORS.white }}>
          {t("aiCorrection")}
        </Text>
        <Text style={{ fontSize: 14, color: COLORS.gray400, marginTop: 4 }}>
          Soumettez vos copies pour une correction automatique par IA
        </Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Step 1: Upload Exam PDF */}
        <Text
          style={{
            fontSize: 16,
            fontWeight: "700",
            color: COLORS.navy,
            marginBottom: 10,
          }}
        >
          1. {t("uploadExam")}
        </Text>

        <TouchableOpacity
          onPress={pickExamPdf}
          style={{
            backgroundColor: COLORS.white,
            borderRadius: 16,
            padding: 24,
            alignItems: "center",
            borderWidth: 2,
            borderStyle: "dashed",
            borderColor: examPdf ? COLORS.orange : "#d1d5db",
          }}
        >
          {examPdf ? (
            <View style={{ alignItems: "center" }}>
              <Ionicons
                name="document-text"
                size={36}
                color={COLORS.orange}
              />
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "600",
                  color: COLORS.navy,
                  marginTop: 8,
                  textAlign: "center",
                }}
                numberOfLines={2}
              >
                {examPdf.name}
              </Text>
              <Text style={{ fontSize: 12, color: COLORS.orange, marginTop: 4 }}>
                Changer le fichier
              </Text>
            </View>
          ) : (
            <View style={{ alignItems: "center" }}>
              <Ionicons name="cloud-upload" size={36} color={COLORS.gray400} />
              <Text
                style={{
                  fontSize: 14,
                  color: COLORS.gray500,
                  marginTop: 8,
                }}
              >
                Appuyez pour sélectionner un PDF
              </Text>
              <Text
                style={{ fontSize: 12, color: COLORS.gray400, marginTop: 4 }}
              >
                Max 20 MB
              </Text>
            </View>
          )}
        </TouchableOpacity>

        {/* Step 2: Upload student images */}
        <Text
          style={{
            fontSize: 16,
            fontWeight: "700",
            color: COLORS.navy,
            marginTop: 24,
            marginBottom: 10,
          }}
        >
          2. {t("uploadCopies")}
        </Text>

        {/* Image grid */}
        {studentImages.length > 0 && (
          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              gap: 8,
              marginBottom: 12,
            }}
          >
            {studentImages.map((img, index) => (
              <View
                key={index}
                style={{
                  width: 90,
                  height: 90,
                  borderRadius: 12,
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                <Image
                  source={{ uri: img.uri }}
                  style={{ width: "100%", height: "100%" }}
                  resizeMode="cover"
                />
                <TouchableOpacity
                  onPress={() => removeImage(index)}
                  style={{
                    position: "absolute",
                    top: 4,
                    right: 4,
                    width: 22,
                    height: 22,
                    borderRadius: 11,
                    backgroundColor: "rgba(0,0,0,0.6)",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Ionicons name="close" size={14} color={COLORS.white} />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        <View style={{ flexDirection: "row", gap: 10 }}>
          <TouchableOpacity
            onPress={pickImages}
            style={{
              flex: 1,
              backgroundColor: COLORS.white,
              borderRadius: 12,
              padding: 14,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              borderWidth: 1,
              borderColor: "#d1d5db",
            }}
          >
            <Ionicons name="images" size={20} color={COLORS.navy} />
            <Text
              style={{ fontSize: 13, fontWeight: "600", color: COLORS.navy }}
            >
              {t("chooseFromGallery")}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={takePhoto}
            style={{
              flex: 1,
              backgroundColor: COLORS.white,
              borderRadius: 12,
              padding: 14,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              borderWidth: 1,
              borderColor: "#d1d5db",
            }}
          >
            <Ionicons name="camera" size={20} color={COLORS.navy} />
            <Text
              style={{ fontSize: 13, fontWeight: "600", color: COLORS.navy }}
            >
              {t("takePhoto")}
            </Text>
          </TouchableOpacity>
        </View>

        {studentImages.length > 0 && (
          <Text
            style={{
              fontSize: 13,
              color: COLORS.gray500,
              marginTop: 8,
              textAlign: "center",
            }}
          >
            {studentImages.length} image{studentImages.length > 1 ? "s" : ""}{" "}
            sélectionnée{studentImages.length > 1 ? "s" : ""} (max 30)
          </Text>
        )}

        {/* Submit button */}
        <TouchableOpacity
          onPress={handleSubmit}
          disabled={!examPdf || studentImages.length === 0}
          style={{
            marginTop: 30,
            backgroundColor:
              examPdf && studentImages.length > 0
                ? COLORS.orange
                : COLORS.gray400,
            borderRadius: 14,
            padding: 18,
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            gap: 10,
          }}
        >
          <Ionicons name="sparkles" size={22} color={COLORS.white} />
          <Text
            style={{ fontSize: 17, fontWeight: "700", color: COLORS.white }}
          >
            {t("submit")}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
