import { View, Text, StyleSheet, Animated, Dimensions } from "react-native";
import { useEffect, useRef, useMemo } from "react";

const { width, height } = Dimensions.get("window");

const colors = [
  "#4f46e5","#22c55e","#f97316","#0ea5e9","#ec4899",
  "#14b8a6","#a855f7","#eab308","#ef4444","#6366f1",
  "#10b981","#f43f5e","#3b82f6","#84cc16","#f59e0b",
  "#06b6d4","#8b5cf6","#fb7185","#34d399","#fde047",
];

const COUNT = 50;

export default function IntroMegaColorsScreen({ navigation }) {
  const fade = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.6)).current;

  const anims = useRef(
    Array.from({ length: COUNT }, () => new Animated.Value(0))
  ).current;

  // Generate random positions ONCE
  const positions = useMemo(
    () =>
      Array.from({ length: COUNT }, () => ({
        top: Math.random() * (height - 40),
        left: Math.random() * (width - 40),
      })),
    []
  );

  useEffect(() => {
    // Animate boxes/circles
    Animated.stagger(
      60,
      anims.map((a) =>
        Animated.loop(
          Animated.sequence([
            Animated.timing(a, { toValue: 1, duration: 600, useNativeDriver: true }),
            Animated.timing(a, { toValue: 0.3, duration: 600, useNativeDriver: true }),
          ])
        )
      )
    ).start();

    // App name animation
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 1200, useNativeDriver: true }),
      Animated.timing(scale, { toValue: 1, duration: 1200, useNativeDriver: true }),
    ]).start();

    const timer = setTimeout(() => {
      navigation.replace("MainTabs");
    }, 7000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      {/* Boxes */}
      {positions.map((pos, i) => (
        <Animated.View
          key={`box-${i}`}
          style={[
            styles.box,
            {
              backgroundColor: colors[i % colors.length],
              opacity: anims[i],
              top: pos.top,
              left: pos.left,
            },
          ]}
        />
      ))}

      {/* Circles */}
      {positions.map((pos, i) => (
        <Animated.View
          key={`circle-${i}`}
          style={[
            styles.circle,
            {
              backgroundColor: colors[(i + 5) % colors.length],
              opacity: anims[i],
              top: pos.top + 20,
              left: pos.left + 20,
            },
          ]}
        />
      ))}

      {/* App Name with Background */}
      <Animated.View
        style={[
          styles.nameBox,
          { opacity: fade, transform: [{ scale }] },
        ]}
      >
        <Text style={styles.appName}>HomeFixer</Text>
        <Text style={styles.tagline}>All Services. One App.</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },

  box: {
    position: "absolute",
    width: 28,
    height: 28,
  },

  circle: {
    position: "absolute",
    width: 22,
    height: 22,
    borderRadius: 11,
  },

  /* App name background */
  nameBox: {
    paddingVertical: 14,
    paddingHorizontal: 26,
    backgroundColor: "rgba(0,0,0,0.6)",
    borderRadius: 16,
    alignItems: "center",
    zIndex: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },

  appName: {
    fontSize: 36,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: 2,
  },

  tagline: {
    marginTop: 6,
    color: "#e5e7eb",
    fontSize: 13,
    letterSpacing: 1,
  },
});
