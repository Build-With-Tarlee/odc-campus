import { Stack, router, useLocalSearchParams } from "expo-router";
import * as Linking from "expo-linking";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { programs } from "@/data/programs";
import { colors } from "@/theme/colors";
import { layout, shadows, spacing, typeScale } from "@/theme/tokens";

export default function ProgramDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const program = programs.find((entry) => entry.id === id);
  const relatedPrograms = programs.filter(
    (entry) => entry.id !== id && entry.category === program?.category
  );

  if (!program) {
    return (
      <SafeAreaView edges={["top", "left", "right", "bottom"]} style={styles.safeArea}>
        <Stack.Screen options={{ title: "Program" }} />
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>Program not found</Text>
          <Text style={styles.emptyText}>
            This entry is missing from the local dummy data.
          </Text>
          <Pressable onPress={() => router.back()} style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>Go back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={["top", "left", "right", "bottom"]} style={styles.safeArea}>
      <Stack.Screen
        options={{
          title: program.title,
          headerBackTitle: "Programs",
        }}
      />
      <ScrollView
        automaticallyAdjustContentInsets
        automaticallyAdjustKeyboardInsets
        automaticallyAdjustsScrollIndicatorInsets
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerCard}>
          <View style={styles.headerMetaRow}>
            <View style={styles.headerPill}>
              <Text style={styles.headerPillText}>{program.category}</Text>
            </View>
            <View style={styles.headerPill}>
              <Text style={styles.headerPillText}>{program.level}</Text>
            </View>
          </View>

          <Text style={styles.headerTitle}>{program.title}</Text>
          <Text style={styles.headerSummary}>{program.summary}</Text>
        </View>

        <View style={styles.body}>
          <View style={styles.infoGrid}>
            <InfoCard label="Location" value={program.location} />
            <InfoCard label="Duration" value={program.duration} />
            <InfoCard label="Schedule" value={program.schedule} />
            <InfoCard label="Cohort size" value={program.cohortSize} />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>What you will learn</Text>
            <Text style={styles.sectionText}>{program.description}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Highlights</Text>
            <View style={styles.bulletList}>
              {program.highlights.map((highlight) => (
                <View key={highlight} style={styles.bulletRow}>
                  <View style={styles.bulletDot} />
                  <Text style={styles.bulletText}>{highlight}</Text>
                </View>
              ))}
            </View>
          </View>

          {relatedPrograms.length > 0 ? (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Related programs</Text>
              <View style={styles.relatedList}>
                {relatedPrograms.map((entry) => (
                  <Pressable
                    key={entry.id}
                    onPress={() => router.replace(`/program/${entry.id}`)}
                    style={styles.relatedCard}
                  >
                    <Text style={styles.relatedCategory}>{entry.category}</Text>
                    <Text style={styles.relatedTitle}>{entry.title}</Text>
                    <Text style={styles.relatedMeta}>
                      {entry.schedule} • {entry.location}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ) : null}

          <Pressable
            onPress={() => Linking.openURL(program.applyUrl)}
            style={styles.ctaButton}
          >
            <Text style={styles.ctaButtonText}>Apply with Google Form</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoCard}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.canvas,
  },
  content: {
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  headerCard: {
    margin: spacing.lg,
    padding: spacing.xl,
    borderRadius: layout.radiusHero,
    minHeight: 300,
    justifyContent: "space-between",
    backgroundColor: colors.inverseSurface,
    borderWidth: 1,
    borderColor: colors.brand,
    ...shadows.soft,
  },
  headerMetaRow: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  headerPill: {
    borderRadius: 999,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  headerPillText: {
    color: colors.ink,
    fontSize: typeScale.caption,
    fontWeight: "700",
  },
  headerTitle: {
    color: colors.inverseCopy,
    fontSize: typeScale.display,
    fontWeight: "800",
    lineHeight: 38,
    marginTop: spacing.lg,
  },
  headerSummary: {
    color: "#D8D8D2",
    fontSize: typeScale.body,
    lineHeight: 24,
    marginTop: spacing.md,
  },
  body: {
    paddingHorizontal: spacing.lg,
    gap: spacing.lg,
  },
  infoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
  },
  infoCard: {
    width: "47%",
    backgroundColor: colors.surface,
    borderRadius: layout.radiusCard,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.line,
  },
  infoLabel: {
    color: colors.copyMuted,
    fontSize: typeScale.caption,
    textTransform: "uppercase",
    letterSpacing: 0.4,
  },
  infoValue: {
    color: colors.ink,
    fontSize: typeScale.body,
    fontWeight: "700",
    marginTop: spacing.xs,
  },
  section: {
    backgroundColor: colors.surface,
    borderRadius: layout.radiusCard,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.line,
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: typeScale.title,
    fontWeight: "800",
    marginBottom: spacing.sm,
  },
  sectionText: {
    color: colors.copy,
    fontSize: typeScale.body,
    lineHeight: 25,
  },
  bulletList: {
    gap: spacing.md,
  },
  bulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.sm,
  },
  bulletDot: {
    width: 10,
    height: 10,
    borderRadius: 999,
    backgroundColor: colors.brand,
    marginTop: 6,
  },
  bulletText: {
    flex: 1,
    color: colors.copy,
    fontSize: typeScale.body,
    lineHeight: 24,
  },
  relatedList: {
    gap: spacing.md,
  },
  relatedCard: {
    borderRadius: 20,
    padding: spacing.md,
    backgroundColor: colors.surfaceMuted,
  },
  relatedCategory: {
    color: colors.brandDeep,
    fontSize: typeScale.caption,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 0.4,
  },
  relatedTitle: {
    color: colors.ink,
    fontSize: typeScale.body,
    fontWeight: "800",
    marginTop: spacing.xs,
  },
  relatedMeta: {
    color: colors.copyMuted,
    fontSize: typeScale.caption,
    marginTop: spacing.xs,
  },
  ctaButton: {
    backgroundColor: colors.brand,
    borderRadius: 999,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    alignItems: "center",
    justifyContent: "center",
    ...shadows.strong,
  },
  ctaButtonText: {
    color: colors.ink,
    fontSize: typeScale.body,
    fontWeight: "800",
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xl,
    gap: spacing.md,
  },
  emptyTitle: {
    color: colors.ink,
    fontSize: typeScale.title,
    fontWeight: "800",
  },
  emptyText: {
    color: colors.copyMuted,
    fontSize: typeScale.body,
    textAlign: "center",
  },
  secondaryButton: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.ink,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  secondaryButtonText: {
    color: colors.ink,
    fontWeight: "700",
  },
});
