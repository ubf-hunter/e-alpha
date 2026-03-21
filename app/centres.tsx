import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, Linking, ActivityIndicator } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../src/constants/theme";
import { useLanguage } from "../src/contexts/LanguageContext";
import { PressableScale } from "../src/components/common/PressableScale";
import { fetchExamCenters } from "../src/services/appService";

export default function CentresScreen() {
  const insets = useSafeAreaInsets();
  const { t } = useLanguage();
  const [centers, setCenters] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCenters();
  }, []);

  async function loadCenters() {
    try {
      const data = await fetchExamCenters();
      setCenters(data);
    } catch (err) {
      console.error("Failed to load exam centers:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.gray100 }}>
      {/* Header */}
      <LinearGradient
        colors={[COLORS.navy, COLORS.navy700]}
        style={{ paddingTop: insets.top + 10, paddingHorizontal: 20, paddingBottom: 24 }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 12 }}>
          <PressableScale onPress={() => router.back()}>
            <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: "rgba(255,255,255,0.1)", justifyContent: "center", alignItems: "center" }}>
              <Ionicons name="arrow-back" size={22} color={COLORS.white} />
            </View>
          </PressableScale>
          <Text style={{ fontSize: 24, fontWeight: "800", color: COLORS.white, marginLeft: 12 }}>
            {t("examCenters")}
          </Text>
        </View>
        <Text style={{ fontSize: 14, color: COLORS.gray400 }}>
          {centers.length} centres disponibles pour le concours ENSP
        </Text>
      </LinearGradient>

      {loading ? (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator size="large" color={COLORS.orange} />
        </View>
      ) : (
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
          {centers.map((center) => (
            <View
              key={center.id}
              style={{
                backgroundColor: COLORS.white,
                borderRadius: 18,
                padding: 18,
                marginBottom: 12,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.05,
                shadowRadius: 6,
                elevation: 2,
              }}
            >
              {/* Header */}
              <View style={{ flexDirection: "row", alignItems: "flex-start" }}>
                <View
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    backgroundColor: center.type === "principal" ? COLORS.orange + "15" : "#f3f4f6",
                    justifyContent: "center",
                    alignItems: "center",
                    marginRight: 14,
                  }}
                >
                  <Ionicons
                    name="location"
                    size={24}
                    color={center.type === "principal" ? COLORS.orange : COLORS.gray500}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                    <Text style={{ fontSize: 16, fontWeight: "700", color: COLORS.navy, flex: 1 }}>
                      {center.name}
                    </Text>
                    {center.type === "principal" && (
                      <View style={{ backgroundColor: COLORS.orange, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 }}>
                        <Text style={{ fontSize: 10, fontWeight: "700", color: COLORS.white }}>PRINCIPAL</Text>
                      </View>
                    )}
                  </View>
                </View>
              </View>

              {/* Details */}
              <View style={{ marginTop: 14, gap: 8, marginLeft: 62 }}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                  <Ionicons name="navigate-outline" size={16} color={COLORS.gray400} />
                  <Text style={{ fontSize: 13, color: COLORS.gray600, flex: 1 }}>{center.address}</Text>
                </View>
                {center.phone && (
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                    <Ionicons name="call-outline" size={16} color={COLORS.gray400} />
                    <Text style={{ fontSize: 13, color: COLORS.gray600 }}>{center.phone}</Text>
                  </View>
                )}
                <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                  <Ionicons name="people-outline" size={16} color={COLORS.gray400} />
                  <Text style={{ fontSize: 13, color: COLORS.gray600 }}>Capacite : {center.capacity} places</Text>
                </View>
              </View>

              {/* Action buttons */}
              <View style={{ flexDirection: "row", gap: 10, marginTop: 14, marginLeft: 62 }}>
                <PressableScale
                  onPress={() => {
                    const query = encodeURIComponent(center.name + " Cameroun");
                    Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${query}`);
                  }}
                  style={{
                    backgroundColor: COLORS.navy + "10",
                    borderRadius: 10,
                    paddingHorizontal: 14,
                    paddingVertical: 8,
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <Ionicons name="map-outline" size={16} color={COLORS.navy} />
                  <Text style={{ fontSize: 12, fontWeight: "600", color: COLORS.navy }}>Voir sur la carte</Text>
                </PressableScale>
                {center.phone && (
                  <PressableScale
                    onPress={() => Linking.openURL(`tel:${center.phone}`)}
                    style={{
                      backgroundColor: "#22c55e15",
                      borderRadius: 10,
                      paddingHorizontal: 14,
                      paddingVertical: 8,
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <Ionicons name="call" size={16} color="#22c55e" />
                    <Text style={{ fontSize: 12, fontWeight: "600", color: "#22c55e" }}>Appeler</Text>
                  </PressableScale>
                )}
              </View>
            </View>
          ))}

          {centers.length === 0 && (
            <View style={{ alignItems: "center", paddingTop: 40 }}>
              <Ionicons name="location-outline" size={48} color={COLORS.gray400} />
              <Text style={{ fontSize: 16, color: COLORS.gray500, marginTop: 12 }}>
                Aucun centre disponible
              </Text>
            </View>
          )}
        </ScrollView>
      )}
    </View>
  );
}
