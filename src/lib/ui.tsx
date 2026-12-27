import { ReactNode } from "react";
import { Pressable, StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";
import { theme } from "./theme";

export function DemoBanner() {
  return <View style={styles.banner}><Text style={styles.bannerText}>DEMO SIMULATION • NOT A REAL BANK</Text></View>;
}
export function PrimaryButton({ title, onPress }: { title: string; onPress: () => void }) {
  return <Pressable style={styles.button} onPress={onPress}><Text style={styles.buttonText}>{title}</Text></Pressable>;
}
export function Field(props: TextInputProps) {
  return <TextInput placeholderTextColor={theme.muted} style={styles.input} {...props} />;
}
export function Card({ children }: { children: ReactNode }) {
  return <View style={styles.card}>{children}</View>;
}
export const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: theme.background, padding: 20 },
  heading: { fontSize: 25, fontWeight: "800", color: theme.text, marginBottom: 6 },
  subheading: { fontSize: 14, color: theme.muted, marginBottom: 22 },
  label: { fontSize: 13, color: theme.text, fontWeight: "700", marginBottom: 7, marginTop: 12 },
  input: { backgroundColor: theme.white, borderWidth: 1, borderColor: theme.border, borderRadius: 13, paddingHorizontal: 15, paddingVertical: 14, fontSize: 16, color: theme.text },
  button: { backgroundColor: theme.blue, padding: 16, borderRadius: 14, alignItems: "center", marginTop: 18 },
  buttonText: { color: theme.white, fontWeight: "800", fontSize: 16 },
  card: { backgroundColor: theme.white, borderRadius: 18, padding: 17, marginTop: 14, borderWidth: 1, borderColor: theme.border },
  banner: { backgroundColor: "#FFF3D6", padding: 9, borderRadius: 9, alignItems: "center", marginBottom: 18 },
  bannerText: { color: "#805B00", fontSize: 10, fontWeight: "900", letterSpacing: 0.6 }
});