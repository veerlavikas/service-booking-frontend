import React, { useState } from "react";
import { View, Text, Switch, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SettingsScreen() {
  const [whatsApp, setWhatsApp] = useState(true);
  const [push, setPush] = useState(true);
  const [email, setEmail] = useState(true);
  const [sms, setSms] = useState(true);
  const [call, setCall] = useState(true);

  const Row = ({ title, value, onChange }) => (
    <View style={styles.row}>
      <Text>{title}</Text>
      <Switch value={value} onValueChange={onChange} />
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.section}>Order related messages</Text>
      <Text style={styles.sub}>
        Order related messages can’t be turned off.
      </Text>

      <Text style={styles.section}>Notifications & reminders</Text>

      <Row title="WhatsApp" value={whatsApp} onChange={setWhatsApp} />
      <Row title="Push Notifications" value={push} onChange={setPush} />
      <Row title="Email" value={email} onChange={setEmail} />
      <Row title="SMS" value={sms} onChange={setSms} />
      <Row title="Voice calls" value={call} onChange={setCall} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  section: { fontSize: 16, fontWeight: "bold", marginTop: 15 },
  sub: { color: "gray", marginVertical: 5 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
});
