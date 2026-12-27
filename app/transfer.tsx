import { useState } from "react";
import { Alert, ScrollView, Text } from "react-native";
import { router } from "expo-router";
import { getUser, transferFunds } from "../src/database/db";
import { getCurrentAccount } from "../src/lib/session";
import { formatNaira } from "../src/lib/format";
import { DemoBanner, Field, PrimaryButton, styles } from "../src/lib/ui";
import { theme } from "../src/lib/theme";

export default function TransferScreen() {
  const sender = getCurrentAccount();
  const user = sender ? getUser(sender) : null;
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [narration, setNarration] = useState("");
  const [pin, setPin] = useState("");

  function submit() {
    if (!sender || !user) return router.replace("/login");
    const value = Number(amount.replace(/,/g, ""));
    try {
      const ref = transferFunds(sender, recipient.trim(), value, narration, pin);
      Alert.alert("Demo transfer successful", `Your simulated transfer of ${formatNaira(Math.round(value * 100))} was recorded.\n\nReference: ${ref}\n\nDEMO ONLY • NOT A REAL PAYMENT`, [{ text: "Done", onPress: () => router.replace("/home") }]);
    } catch (error) {
      Alert.alert("Transfer not completed", error instanceof Error ? error.message : "Please try again.");
    }
  }

  return <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
    <DemoBanner />
    <Text style={styles.heading}>Transfer money</Text>
    <Text style={styles.subheading}>Send demo funds to another Siwaak Pay account on this device.</Text>
    <Text style={styles.label}>Your account</Text>
    <Text style={{ color: theme.text, fontWeight: "800" }}>{user?.account_number} • {user?.full_name}</Text>
    <Text style={styles.label}>Recipient account number</Text>
    <Field value={recipient} onChangeText={setRecipient} placeholder="10-digit demo account number" keyboardType="number-pad" maxLength={10} />
    <Text style={styles.label}>Amount (₦)</Text>
    <Field value={amount} onChangeText={setAmount} placeholder="e.g. 2500" keyboardType="decimal-pad" />
    <Text style={styles.label}>Narration</Text>
    <Field value={narration} onChangeText={setNarration} placeholder="What is this transfer for?" />
    <Text style={styles.label}>Transaction PIN</Text>
    <Field value={pin} onChangeText={setPin} placeholder="4-digit PIN" keyboardType="number-pad" secureTextEntry maxLength={4} />
    <PrimaryButton title="Confirm demo transfer" onPress={submit} />
    <Text onPress={() => router.back()} style={{ textAlign: "center", color: theme.blue, marginTop: 22, fontWeight: "700" }}>Cancel</Text>
  </ScrollView>;
}