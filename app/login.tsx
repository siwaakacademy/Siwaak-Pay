import { useState } from "react";
import { Alert, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { DemoBanner, Field, PrimaryButton, styles } from "../src/lib/ui";
import { getUser } from "../src/database/db";
import { setCurrentAccount } from "../src/lib/session";
import { theme } from "../src/lib/theme";

export default function LoginScreen() {
  const [account, setAccount] = useState("2000000001");
  const [pin, setPin] = useState("1234");

  function login() {
    const user = getUser(account.trim());
    if (!user || user.pin !== pin) {
      Alert.alert("Unable to sign in", "Check your demo account number and PIN.");
      return;
    }
    setCurrentAccount(user.account_number);
    router.replace("/home");
  }

  return <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
    <View style={{ alignItems: "center", marginTop: 45, marginBottom: 28 }}>
      <View style={{ width: 76, height: 76, borderRadius: 24, backgroundColor: theme.blue, alignItems: "center", justifyContent: "center" }}>
        <Text style={{ color: "white", fontSize: 42, fontWeight: "900" }}>S</Text>
      </View>
      <Text style={{ fontSize: 30, fontWeight: "900", color: theme.deepBlue, marginTop: 12 }}>Siwaak Pay</Text>
      <Text style={{ color: theme.muted, marginTop: 4 }}>Send • Pay • Grow</Text>
    </View>
    <DemoBanner />
    <Text style={styles.heading}>Welcome back</Text>
    <Text style={styles.subheading}>Sign in to your demo account.</Text>
    <Text style={styles.label}>10-digit account number</Text>
    <Field value={account} onChangeText={setAccount} keyboardType="number-pad" maxLength={10} placeholder="Account number" />
    <Text style={styles.label}>4-digit transaction PIN</Text>
    <Field value={pin} onChangeText={setPin} keyboardType="number-pad" secureTextEntry maxLength={4} placeholder="PIN" />
    <PrimaryButton title="Log in" onPress={login} />
    <Text onPress={() => router.push("/register")} style={{ color: theme.blue, textAlign: "center", marginTop: 22, fontWeight: "700" }}>Create a demo account</Text>
    <Text style={{ color: theme.muted, textAlign: "center", fontSize: 12, marginTop: 26 }}>Sample: 2000000001 • PIN: 1234</Text>
  </ScrollView>;
}