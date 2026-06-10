import { Pressable, StyleSheet, Text, View } from "react-native";

import { Program } from "@/types/program";
import { colors } from "@/theme/colors";
import { layout, shadows, spacing, typeScale } from "@/theme/tokens";

type ProgramCardProps = {
  program: Program;
  onPress: () => void;
};

export function ProgramCard({ program, onPress }: ProgramCardProps) {
  return (
    <Pressable onPress={onPress} style={styles.wrapper}>
      <View style={styles.card}>
        <View style={styles.topRow}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>{program.category}</Text>
          </View>
          <Text style={styles.level}>{program.level}</Text>
        </View>

        <Text style={styles.title}>{program.title}</Text>
        <Text style={styles.summary}>{program.summary}</Text>

        <View style={styles.metaRow}>
          <Text style={styles.metaText}>{program.duration}</Text>
          <Text style={styles.metaDot}>•</Text>
          <Text style={styles.metaText}>{program.location}</Text>
        </View>

        <View style={styles.footerRow}>
          <Text style={styles.dateText}>{program.schedule}</Text>
          <Text style={styles.linkText}>View details</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: layout.radiusCard,
  },
  card: {
    borderRadius: layout.radiusCard,
    padding: spacing.lg,
    minHeight: 220,
    justifyContent: "space-between",
    backgroundColor: colors.inverseSurface,
    borderWidth: 1,
    borderColor: colors.brand,
    ...shadows.soft,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  tag: {
    backgroundColor: colors.brand,
    borderRadius: 999,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  tagText: {
    color: colors.ink,
    fontSize: typeScale.caption,
    fontWeight: "800",
  },
  level: {
    color: colors.inverseCopy,
    fontSize: typeScale.caption,
    fontWeight: "700",
  },
  title: {
    color: colors.inverseCopy,
    fontSize: typeScale.title,
    fontWeight: "800",
    lineHeight: 30,
    marginTop: spacing.lg,
  },
  summary: {
    color: "#D8D8D2",
    fontSize: typeScale.body,
    lineHeight: 24,
    marginTop: spacing.sm,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    marginTop: spacing.lg,
  },
  metaText: {
    color: colors.inverseCopy,
    fontSize: typeScale.caption,
    fontWeight: "600",
  },
  metaDot: {
    color: colors.brand,
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: spacing.lg,
  },
  dateText: {
    color: colors.brand,
    fontSize: typeScale.caption,
    fontWeight: "700",
  },
  linkText: {
    color: colors.inverseCopy,
    fontSize: typeScale.caption,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
});
