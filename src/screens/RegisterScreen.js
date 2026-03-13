import { View, Text, TextInput, TouchableOpacity, Animated, StyleSheet } from "react-native";
import { useContext, useEffect, useRef, useState } from "react";
import { AuthContext } from "../context/AuthContext";

export default function RegisterScreen({ navigation }) {
  const { register } = useContext(AuthContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const fade = useRef(new Animated.Value(0)).current;
  const slide = useRef(new Animated.Value(40)).current;
  const bg1 = useRef(new Animated.Value(0)).current;
  const bg2 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(slide, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(bg1, { toValue: 1, duration: 6000, useNativeDriver: true }),
        Animated.timing(bg1, { toValue: 0, duration: 6000, useNativeDriver: true }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(bg2, { toValue: 1, duration: 8000, useNativeDriver: true }),
        Animated.timing(bg2, { toValue: 0, duration: 8000, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const y1 = bg1.interpolate({ inputRange: [0, 1], outputRange: [0, -60] });
  const y2 = bg2.interpolate({ inputRange: [0, 1], outputRange: [0, 80] });

  const handleRegister = async () => {
    try {
      await register(name, email, phone, password);
      alert("Registered! Please login.");
      navigation.navigate("Login");
    } catch {
      alert("Register Failed");
    }
  };

  return (
    <View style={bg.container}>
      <Animated.View style={[bg.circle1, { transform: [{ translateY: y1 }] }]} />
      <Animated.View style={[bg.circle2, { transform: [{ translateY: y2 }] }]} />

      <Animated.View style={[styles.card, { opacity: fade, transform: [{ translateY: slide }] }]}>
        <Text style={styles.title}>Create Account</Text>
        <TextInput style={styles.input} placeholder="Name" value={name} onChangeText={setName} />
        <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} />
        <TextInput style={styles.input} placeholder="Phone" value={phone} onChangeText={setPhone} />
        <TextInput style={styles.input} placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
        <TouchableOpacity style={styles.btn} onPress={handleRegister}>
          <Text style={styles.btnText}>Register</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const bg = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#4f46e5",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  circle1: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "rgba(255,255,255,0.15)",
    top: -40,
    left: -40,
  },
  circle2: {
    position: "absolute",
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: "rgba(255,255,255,0.1)",
    bottom: -60,
    right: -60,
  },
});

const styles = StyleSheet.create({
  card: { width: "85%", backgroundColor: "#fff", padding: 25, borderRadius: 18, elevation: 8 },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 20, textAlign: "center" },
  input: { borderWidth: 1, borderColor: "#ddd", borderRadius: 10, padding: 12, marginBottom: 15 },
  btn: { backgroundColor: "#4f46e5", padding: 14, borderRadius: 12, alignItems: "center" },
  btnText: { color: "#fff", fontWeight: "600" },
});
