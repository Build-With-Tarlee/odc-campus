import { Stack, router } from "expo-router";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ProgramCard } from "@/components/ProgramCard";
import { programs } from "@/data/programs";
import { colors } from "@/theme/colors";
import { layout, spacing, typeScale } from "@/theme/tokens";

const categories = ["All", "Bootcamp", "Hackathon", "Meetup", "Workshop"] as const;

export default function HomeScreen() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>("All");
  const [query, setQuery] = useState("");

  const featuredPrograms = programs.filter((program) => program.featured);
  const normalizedQuery = query.trim().toLowerCase();

  const filteredPrograms = programs.filter((program) => {
    const matchesCategory =
      activeCategory === "All" || program.category === activeCategory;
    const matchesQuery =
      normalizedQuery.length === 0 ||
      [
        program.title,
        program.summary,
        program.location,
        program.level,
        program.category,
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);

    return matchesCategory && matchesQuery;
  });

  return (
    <SafeAreaView edges={["top", "left", "right", "bottom"]} style={styles.safeArea}>
      <Stack.Screen
        options={{
          title: "ODC Programs",
          headerSearchBarOptions: {
            placeholder: "Search programs",
            tintColor: colors.brand,
            hideWhenScrolling: true,
            autoCapitalize: "none",
            onChangeText: (event) => setQuery(event.nativeEvent.text),
            onCancelButtonPress: () => setQuery(""),
          },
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
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Browse by format</Text>
          <Text style={styles.sectionSubtitle}>
            Tap a category to narrow the list.
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}
        >
          {categories.map((category) => {
            const isActive = category === activeCategory;

            return (
              <Pressable
                key={category}
                onPress={() => setActiveCategory(category)}
                style={[
                  styles.chip,
                  isActive && styles.chipActive,
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    isActive && styles.chipTextActive,
                  ]}
                >
                  {category}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured now</Text>
          <Text style={styles.sectionSubtitle}>
            Recommended opportunities with strong momentum.
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.featuredRow}
        >
          {featuredPrograms.map((program) => (
            <View key={program.id} style={styles.featuredCardWrap}>
              <ProgramCard
                program={program}
                onPress={() => router.push(`/program/${program.id}`)}
              />
            </View>
          ))}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Programs</Text>
          <Text style={styles.sectionSubtitle}>
            {filteredPrograms.length} opportunities available right now.
          </Text>
        </View>

        {filteredPrograms.length > 0 ? (
          <View style={styles.programList}>
            {filteredPrograms.map((program) => (
              <ProgramCard
                key={program.id}
                program={program}
                onPress={() => router.push(`/program/${program.id}`)}
              />
            ))}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No matching programs yet</Text>
            <Text style={styles.emptyText}>
              Try a different keyword or switch back to the All category.
            </Text>
            <Pressable
              onPress={() => {
                setQuery("");
                setActiveCategory("All");
              }}
              style={styles.resetButton}
            >
              <Text style={styles.resetButtonText}>Clear filters</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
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
  sectionHeader: {
    paddingHorizontal: spacing.lg,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: typeScale.title,
    fontWeight: "800",
  },
  sectionSubtitle: {
    color: colors.copyMuted,
    fontSize: typeScale.caption,
    marginTop: 4,
  },
  chipRow: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  chip: {
    borderWidth: 1,
    borderColor: colors.ink,
    backgroundColor: colors.surface,
    borderRadius: 999,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  chipActive: {
    backgroundColor: colors.brand,
    borderColor: colors.brand,
  },
  chipText: {
    color: colors.ink,
    fontSize: typeScale.caption,
    fontWeight: "700",
  },
  chipTextActive: {
    color: colors.ink,
  },
  featuredRow: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  featuredCardWrap: {
    width: 300,
  },
  programList: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  emptyState: {
    marginHorizontal: spacing.lg,
    padding: spacing.xl,
    borderRadius: layout.radiusCard,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: "flex-start",
    gap: spacing.md,
  },
  emptyTitle: {
    color: colors.ink,
    fontSize: typeScale.title,
    fontWeight: "800",
  },
  emptyText: {
    color: colors.copy,
    fontSize: typeScale.body,
    lineHeight: 24,
  },
  resetButton: {
    backgroundColor: colors.brand,
    borderRadius: 999,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  resetButtonText: {
    color: colors.ink,
    fontSize: typeScale.caption,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 0.4,
  },
});
