import { useState } from "react";
import { Alert, ScrollView, Text } from "react-native";
import { router } from "expo-router";
import { registerUser } from "../src/database/db";
import { DemoBanner, Field, PrimaryButton, styles } from "../src/lib/ui";
import { setCurrentAccount } from "../src/lib/session";

export default function RegisterScreen() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pin, setPin] = useState("");

  function createAccount() {
    if (name.trim().length < 3) return Alert.alert("Check your name", "Enter your full name.");
    if (!/^0\d{10}$/.test(phone)) return Alert.alert("Check your phone number", "Enter an 11-digit Nigerian phone number starting with 0.");
    if (!/^\d{4}$/.test(pin)) return Alert.alert("Check your PIN", "Choose a 4-digit demo PIN.");
    try {
      const account = registerUser(name, phone, pin);
      setCurrentAccount(account);
      Alert.alert("Demo account created", `Your Siwaak Pay demo account number is ${account}.`, [{ text: "Continue", onPress: () => router.replace("/home") }]);
    } catch {
      Alert.alert("Registration failed", "This phone number may already be registered on this device.");
    }
  }

  return <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
    <DemoBanner />
    <Text style={styles.heading}>Create account</Text>
    <Text style={styles.subheading}>Register a local demo account on this device.</Text>
    <Text style={styles.label}>Full name</Text>
    <Field value={name} onChangeText={setName} placeholder="e.g. Amina Yusuf" autoCapitalize="words" />
    <Text style={styles.label}>Phone number</Text>
    <Field value={phone} onChangeText={setPhone} placeholder="08012345678" keyboardType="phone-pad" maxLength={11} />
    <Text style={styles.label}>Create 4-digit demo PIN</Text>
    <Field value={pin} onChangeText={setPin} placeholder="••••" keyboardType="number-pad" secureTextEntry maxLength={4} />
    <PrimaryButton title="Create demo account" onPress={createAccount} />
    <Text onPress={() => router.back()} style={{ textAlign: "center", color: "#0866D9", marginTop: 22, fontWeight: "700" }}>Back to login</Text>
  </ScrollView>;
}