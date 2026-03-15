import React from "react";
import { ScrollView, View } from "react-native";
import { Header } from "../../src/components/dashboard/Header";
import { StatsRow } from "../../src/components/dashboard/StatsRow";
import { ProgressLevel } from "../../src/components/dashboard/ProgressLevel";
import { CurrentCourse } from "../../src/components/dashboard/CurrentCourse";
import { ExploreTopics } from "../../src/components/dashboard/ExploreTopics";
import { MemberBanner } from "../../src/components/dashboard/MemberBanner";
import { DailyChallenge } from "../../src/components/dashboard/DailyChallenge";
import { WeeklySummary } from "../../src/components/dashboard/WeeklySummary";
import { COLORS } from "../../src/constants/theme";

export default function DashboardScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: COLORS.gray100 }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        {/* Navy header zone */}
        <View style={{ backgroundColor: COLORS.navy, paddingBottom: 20 }}>
          <Header />
          <StatsRow />
          <ProgressLevel />
        </View>

        {/* Content on light background */}
        <CurrentCourse />
        <ExploreTopics />
        <MemberBanner />
        <DailyChallenge />
        <WeeklySummary />
      </ScrollView>
    </View>
  );
}
