import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { Discipline } from "@crux/shared";

const DISCIPLINE_LABELS: Record<Discipline, string> = {
  bouldering: "Bouldering",
  top_rope: "Top rope",
  lead: "Lead",
  trad: "Trad",
};

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.brand}>Crux</Text>
      <Text style={styles.tagline}>Find the right climbing partner.</Text>
      <View style={styles.chips}>
        {Discipline.options.map((d) => (
          <Text key={d} style={styles.chip}>
            {DISCIPLINE_LABELS[d]}
          </Text>
        ))}
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    paddingHorizontal: 24,
  },
  brand: {
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 2,
    textTransform: "uppercase",
    color: "#059669",
  },
  tagline: {
    fontSize: 24,
    fontWeight: "600",
    textAlign: "center",
    color: "#111",
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
    marginTop: 8,
  },
  chip: {
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.1)",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    color: "#333",
  },
});
