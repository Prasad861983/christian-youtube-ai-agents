import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <Text style={styles.brand}>✦ CHRISTIAN YOUTUBE AI AGENTS</Text>
      <Text style={styles.eyebrow}>తెలుగు · ENGLISH</Text>
      <Text style={styles.title}>Biblical truth. Careful research. Faithful teaching.</Text>
      <Text style={styles.subtitle}>
        బైబిల్ ఆధారిత పరిశోధన, క్రమబద్ధమైన వేదాంత అధ్యయనం, క్రైస్తవ బోధనా కంటెంట్ కోసం ద్విభాషా వేదిక.
      </Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Systematic Theology Agent</Text>
        <Text style={styles.body}>మొదటి దశ: సిద్ధాంత ప్రశ్నలను పరిశోధనకు సిద్ధం చేయడం.</Text>
        <Text style={styles.body}>First milestone: a structured, Scripture-first theology research workflow.</Text>
        <Text style={styles.status}>AI connection will be enabled in the next milestone.</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Research principles</Text>
        <Text style={styles.body}>• Scripture references must be verifiable.</Text>
        <Text style={styles.body}>• Interpretation and inference must be labelled.</Text>
        <Text style={styles.body}>• Teaching outputs require human review.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#0b1020" },
  container: { padding: 24, paddingTop: 58, gap: 18 },
  brand: { color: "#eef2ff", fontWeight: "800", letterSpacing: 1, fontSize: 13 },
  eyebrow: { color: "#9ac3ff", fontSize: 12, letterSpacing: 2, fontWeight: "700" },
  title: { color: "#eef2ff", fontSize: 34, lineHeight: 41, fontWeight: "800" },
  subtitle: { color: "#a8b3c7", fontSize: 16, lineHeight: 25 },
  card: { backgroundColor: "#121a2c", borderColor: "#2b3850", borderWidth: 1, borderRadius: 16, padding: 18, gap: 10 },
  cardTitle: { color: "#eef2ff", fontSize: 20, fontWeight: "700" },
  body: { color: "#a8b3c7", fontSize: 15, lineHeight: 23 },
  status: { color: "#9ac3ff", fontSize: 13, lineHeight: 20, marginTop: 6 }
});
