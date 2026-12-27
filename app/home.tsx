import { useCallback, useState } from "react";
import { Alert, ScrollView, Text, View, Pressable } from "react-native";
import { useFocusEffect, router } from "expo-router";
import { getCurrentAccount, setCurrentAccount } from "../src/lib/session";
import { getUser, getTransactions } from "../src/database/db";
import { formatNaira } from "../src/lib/format";
import { Card, DemoBanner, PrimaryButton, styles } from "../src/lib/ui";
import { theme } from "../src/lib/theme";

export default function HomeScreen() {
  const [refresh, setRefresh] = useState(0);
  const [hidden, setHidden] = useState(false);
  const account = getCurrentAccount();
  const user = account ? getUser(account) : null;
  const transactions = account ? getTransactions(account).slice(0, 3) : [];

  useFocusEffect(useCallback(() => {
    if (!getCurrentAccount()) router.replace("/login");
    setRefresh((n) => n + 1);
  }, []));

  if (!user) return null;

  return <ScrollView contentContainerStyle={styles.page}>
    <DemoBanner />
    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
      <View><Text style={{ color: theme.muted }}>Good day,</Text><Text style={{ fontSize: 22, fontWeight: "900", color: theme.text }}>{user.full_name}</Text></View>
      <Pressable onPress={() => Alert.alert("Siwaak Pay", "Offline banking simulator")}><Text style={{ color: theme.blue, fontWeight: "900", fontSize: 17 }}>SP</Text></Pressable>
    </View>
    <Card>
      <Text style={{ color: theme.muted, fontWeight: "600" }}>Available demo balance</Text>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 8 }}>
        <Text style={{ fontSize: 29, fontWeight: "900", color: theme.deepBlue }}>{hidden ? "₦ ••••••" : formatNaira(user.balance_kobo)}</Text>
        <Text onPress={() => setHidden(!hidden)} style={{ color: theme.blue, fontWeight: "700" }}>{hidden ? "Show" : "Hide"}</Text>
      </View>
      <Text style={{ color: theme.muted, marginTop: 12, fontSize: 12 }}>Account number: {user.account_number}</Text>
    </Card>
    <View style={{ flexDirection: "row", gap: 10, marginTop: 16 }}>
      <View style={{ flex: 1 }}><PrimaryButton title="Transfer" onPress={() => router.push("/transfer")} /></View>
      <View style={{ flex: 1 }}><PrimaryButton title="History" onPress={() => router.push("/history")} /></View>
    </View>
    <Card>
      <Text style={{ fontSize: 17, color: theme.text, fontWeight: "800" }}>Quick actions</Text>
      <Text style={{ color: theme.muted, marginTop: 9, lineHeight: 22 }}>Airtime, data and bill-payment simulations will be added in the next development stage.</Text>
    </Card>
    <Card>
      <Text style={{ fontSize: 17, color: theme.text, fontWeight: "800" }}>Recent activity</Text>
      {transactions.length === 0 ? <Text style={{ color: theme.muted, marginTop: 12 }}>No transactions yet.</Text> : transactions.map((tx) =>
        <View key={tx.id} style={{ borderTopWidth: 1, borderTopColor: theme.border, paddingVertical: 12, marginTop: 8 }}>
          <Text style={{ fontWeight: "700", color: theme.text }}>{tx.recipient_name}</Text>
          <Text style={{ color: theme.muted, fontSize: 12 }}>{tx.reference} • {tx.status}</Text>
          <Text style={{ color: theme.blue, fontWeight: "800", marginTop: 4 }}>{formatNaira(tx.amount_kobo)}</Text>
        </View>
      )}
    </Card>
    <Text onPress={() => { setCurrentAccount(null); router.replace("/login"); }} style={{ color: theme.red, textAlign: "center", marginTop: 24, fontWeight: "800" }}>Log out</Text>
  </ScrollView>;
}