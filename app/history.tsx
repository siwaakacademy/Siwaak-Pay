import { ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { getCurrentAccount } from "../src/lib/session";
import { getTransactions } from "../src/database/db";
import { formatNaira } from "../src/lib/format";
import { Card, DemoBanner, styles } from "../src/lib/ui";
import { theme } from "../src/lib/theme";

export default function HistoryScreen() {
  const account = getCurrentAccount();
  const rows = account ? getTransactions(account) : [];
  return <ScrollView contentContainerStyle={styles.page}>
    <DemoBanner />
    <Text style={styles.heading}>Transactions</Text>
    <Text style={styles.subheading}>Your locally stored demo activity.</Text>
    {rows.length === 0 ? <Card><Text style={{ color: theme.muted }}>No transactions yet. Make a demo transfer to see it here.</Text></Card> : rows.map((tx) => {
      const incoming = tx.recipient_account === account;
      return <Card key={tx.id}>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text style={{ fontWeight: "800", color: theme.text }}>{incoming ? "Money received" : "Transfer sent"}</Text>
          <Text style={{ color: theme.green, fontWeight: "800" }}>{tx.status}</Text>
        </View>
        <Text style={{ color: theme.muted, marginTop: 6 }}>{tx.recipient_name} • {tx.reference}</Text>
        <Text style={{ color: theme.blue, fontSize: 19, fontWeight: "900", marginTop: 9 }}>{incoming ? "+" : "-"}{formatNaira(tx.amount_kobo)}</Text>
        <Text style={{ color: theme.muted, fontSize: 11, marginTop: 5 }}>DEMO SIMULATION • NOT VALID FOR PAYMENT</Text>
      </Card>;
    })}
    <Text onPress={() => router.back()} style={{ textAlign: "center", color: theme.blue, marginTop: 24, fontWeight: "700" }}>Back</Text>
  </ScrollView>;
}