import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Share,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Clipboard from "expo-clipboard";

export default function RewardsScreen() {
  const a1 = useRef(new Animated.Value(0)).current;
  const a2 = useRef(new Animated.Value(0)).current;

  const [refCode] = useState("SERVE100");
  const referLink = `https://yourapp.com/ref/${refCode}`;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(a1, { toValue: 1, duration: 7000, useNativeDriver: true }),
        Animated.timing(a1, { toValue: 0, duration: 7000, useNativeDriver: true }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(a2, { toValue: 1, duration: 9000, useNativeDriver: true }),
        Animated.timing(a2, { toValue: 0, duration: 9000, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const y1 = a1.interpolate({ inputRange: [0, 1], outputRange: [0, -80] });
  const y2 = a2.interpolate({ inputRange: [0, 1], outputRange: [0, 100] });

  const shareNow = async () => {
    try {
      await Share.share({
        message: `Book services & get ₹100 off! Use my code ${refCode}\n${referLink}`,
      });
    } catch (err) {
      console.log(err);
    }
  };

  const copyLink = async () => {
    await Clipboard.setStringAsync(referLink);
    Alert.alert("Copied", "Referral link copied!");
  };

  return (
    <SafeAreaView style={styles.root}>
      {/* Floating Circles */}
      <Animated.View style={[styles.circleTop, { transform: [{ translateY: y1 }] }]} />
      <Animated.View style={[styles.circleBottom, { transform: [{ translateY: y2 }] }]} />

      <View style={styles.container}>
        <Text style={styles.title}>Refer & Earn</Text>

        {/* Earnings Summary */}
        <View style={styles.summary}>
          <View>
            <Text style={styles.sumTitle}>Your Earnings</Text>
            <Text style={styles.amount}>₹300</Text>
          </View>
          <View>
            <Text style={styles.sumTitle}>Friends Joined</Text>
            <Text style={styles.amount}>3</Text>
          </View>
        </View>

        {/* Refer Card */}
        <View style={styles.card}>
          <Text style={styles.subtitle}>Invite Friends</Text>
          <Text style={styles.text}>
            Give ₹100, Get ₹100 when your friend completes first service.
          </Text>

          <View style={styles.codeBox}>
            <Text style={styles.code}>{refCode}</Text>
            <TouchableOpacity onPress={copyLink}>
              <Text style={styles.copy}>Copy</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.mainBtn} onPress={shareNow}>
            <Text style={styles.mainText}>Share & Earn</Text>
          </TouchableOpacity>
        </View>

        {/* How it works */}
        <View style={styles.how}>
          <Text style={styles.subtitle}>How it works?</Text>
          <Text style={styles.step}>1. Share your referral code</Text>
          <Text style={styles.step}>2. Friend books a service</Text>
          <Text style={styles.step}>3. They get ₹100 off</Text>
          <Text style={styles.step}>4. You earn ₹100</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#EEF2FF", overflow: "hidden" },
  container: { flex: 1, padding: 20, zIndex: 1 },

  title: { fontSize: 26, fontWeight: "700", color: "#1e1b4b" },

  summary: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    elevation: 4,
  },

  sumTitle: { color: "#666", fontSize: 14 },
  amount: { fontSize: 22, fontWeight: "700", color: "#1e1b4b" },

  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 16,
    marginTop: 20,
    elevation: 5,
  },

  subtitle: { fontWeight: "700", fontSize: 16, color: "#1e1b4b" },
  text: { marginVertical: 8, color: "#444" },

  codeBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#EEF2FF",
    padding: 12,
    borderRadius: 10,
    marginVertical: 10,
  },

  code: { fontWeight: "700", fontSize: 18, color: "#4f46e5" },
  copy: { color: "#4f46e5", fontWeight: "600" },

  mainBtn: {
    backgroundColor: "#4f46e5",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },

  mainText: { color: "#fff", fontWeight: "700", fontSize: 16 },

  how: {
    marginTop: 20,
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    elevation: 4,
  },

  step: { marginTop: 6, color: "#444" },

  circleTop: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "rgba(79,70,229,0.25)",
    top: -80,
    left: -80,
  },

  circleBottom: {
    position: "absolute",
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: "rgba(99,102,241,0.25)",
    bottom: -100,
    right: -100,
  },
});
