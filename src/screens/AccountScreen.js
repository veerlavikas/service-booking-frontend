import React, { useContext, useRef, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
} from "react-native";
import { AuthContext } from "../context/AuthContext";
import { useIsFocused } from "@react-navigation/native";

export default function AccountScreen({ navigation }) {
  const { user, logout } = useContext(AuthContext);

  // Card animation
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const isFocused = useIsFocused();

  // Background circle animation
  const a1 = useRef(new Animated.Value(0)).current;
  const a2 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Card animation on focus
    if (isFocused) {
      fadeAnim.setValue(0);
      slideAnim.setValue(40);

      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isFocused]);

  useEffect(() => {
    // Floating circles loop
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

  if (!user) {
    return (
      <View style={styles.container}>
        {/* Floating circles */}
        <Animated.View style={[styles.circleTop, { transform: [{ translateY: y1 }] }]} />
        <Animated.View style={[styles.circleBottom, { transform: [{ translateY: y2 }] }]} />

        <Animated.View
          style={[
            styles.card,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >
          <Text style={styles.title}>Please Login</Text>

          <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("Login")}>
            <Text style={styles.btnText}>Login</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.outlineBtn} onPress={() => navigation.navigate("Register")}>
            <Text style={styles.outlineText}>Register</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Floating circles */}
      <Animated.View style={[styles.circleTop, { transform: [{ translateY: y1 }] }]} />
      <Animated.View style={[styles.circleBottom, { transform: [{ translateY: y2 }] }]} />

      <Animated.View
        style={[
          styles.card,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}
      >
        <Text style={styles.title}>Hello, {user.name || user.email}</Text>

        {[
          { label: "My Bookings", screen: "MyBookings" },
          { label: "Manage Address", screen: "ManageAddress" },
          { label: "Settings", screen: "Settings" },
          { label: "About", screen: "About" },
        ].map((item) => (
          <TouchableOpacity
            key={item.label}
            style={styles.item}
            onPress={() => navigation.navigate(item.screen)}
          >
            <Text style={styles.itemText}>{item.label}</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={[styles.btn, { backgroundColor: "#ff4d4d" }]}
          onPress={logout}
        >
          <Text style={styles.btnText}>Logout</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EEF2FF",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  card: {
    width: "85%",
    backgroundColor: "rgba(79,70,229,0.25)",
    padding: 25,
    borderRadius: 16,
    elevation: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 20,
    textAlign: "center",
    color: "#1e1b4b",
  },
  btn: {
    backgroundColor: "#4f46e5",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  btnText: {
    color: "#fff",
    fontWeight: "600",
  },
  outlineBtn: {
    borderWidth: 1,
    borderColor: "#4f46e5",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  outlineText: {
    color: "#4f46e5",
    fontWeight: "600",
  },
  item: {
    padding: 14,
    borderRadius: 10,
    backgroundColor: "#f1f3f5",
    marginBottom: 10,
  },
  itemText: {
    fontSize: 16,
    fontWeight: "500",
  },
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
