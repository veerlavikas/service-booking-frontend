import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
  Animated,
  TextInput,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useEffect, useRef, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { Video } from "expo-av";

const { width } = Dimensions.get("window");
const CARD_WIDTH = width / 2 - 24;

const banners = [
  require("../assets/images/banner3.jpg"),
  require("../assets/images/banner2.jpg"),
  require("../assets/images/banner1.jpg"),
];

const serviceVideos = [
  { id: 1, title: "AC Service", video: require("../assets/videos/ac.mp4") },
  { id: 2, title: "Electrician", video: require("../assets/videos/electrician.mp4") },
  { id: 3, title: "Plumber", video: require("../assets/videos/plumbing.mp4") },
];

const categories = [
  { id: 1, name: "AC & Appliances", image: require("../assets/images/ac1.png") },
  { id: 2, name: "Cleaning", image: require("../assets/images/cleaning1.png") },
  { id: 3, name: "Plumber", image: require("../assets/images/plumber1.png") },
  { id: 4, name: "Electrician", image: require("../assets/images/electrician1.png") },
  { id: 5, name: "Carpenter", image: require("../assets/images/carpenter1.png") },
];

export default function HomeScreen() {
  const navigation = useNavigation();
  const [search, setSearch] = useState("");
  const [address, setAddress] = useState("Detecting location...");
  const bannerRef = useRef(null);
  const [bannerIndex, setBannerIndex] = useState(0);

  const a1 = useRef(new Animated.Value(0)).current;
  const a2 = useRef(new Animated.Value(0)).current;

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

    const interval = setInterval(() => {
      const next = (bannerIndex + 1) % banners.length;
      bannerRef.current?.scrollToIndex({ index: next, animated: true });
      setBannerIndex(next);
    }, 3000);

    return () => clearInterval(interval);
  }, [bannerIndex]);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") return;
      let loc = await Location.getCurrentPositionAsync({});
      let geo = await Location.reverseGeocodeAsync(loc.coords);
      if (geo.length > 0) {
        const p = geo[0];
        setAddress(`${p.city || p.subregion}, ${p.region}`);
      }
    })();
  }, []);

  const y1 = a1.interpolate({ inputRange: [0, 1], outputRange: [0, -80] });
  const y2 = a2.interpolate({ inputRange: [0, 1], outputRange: [0, 100] });

  const filtered = categories.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Floating circles */}
      <Animated.View style={[styles.circleTop, { transform: [{ translateY: y1 }] }]} />
      <Animated.View style={[styles.circleBottom, { transform: [{ translateY: y2 }] }]} />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.locationTitle}>Your Location</Text>
            <Text style={styles.locationSub}>{address}</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate("Cart")}>
            <Ionicons name="cart-outline" size={26} color="#1e1b4b" />
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchBox}>
          <Ionicons name="search" size={20} color="#666" style={{ marginRight: 6 }} />
          <TextInput
            placeholder="Search for 'AC service'"
            value={search}
            onChangeText={setSearch}
            style={{ flex: 1 }}
          />
        </View>

        {/* Auto Banners */}
        <FlatList
          ref={bannerRef}
          data={banners}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_, i) => i.toString()}
          renderItem={({ item }) => <Image source={item} style={styles.banner} />}
        />

        {/* Videos */}
        <Text style={styles.title}>Service Videos</Text>
        <FlatList
          data={serviceVideos}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.videoCard}>
              <Video
                source={item.video}
                style={styles.video}
                useNativeControls
                resizeMode="cover"
                isLooping
              />
              <Text style={styles.videoTitle}>{item.title}</Text>
            </View>
          )}
        />

        {/* Services */}
        <Text style={styles.title}>Explore Our Services</Text>
        <FlatList
          data={filtered}
          numColumns={2}
          scrollEnabled={false}
          keyExtractor={(item) => item.id.toString()}
          columnWrapperStyle={{ justifyContent: "space-between" }}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 30 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() =>
                navigation.navigate("SubCategory", {
                  categoryId: item.id,
                  title: item.name,
                })
              }
            >
              <View style={styles.iconBox}>
                <Image source={item.image} style={styles.img} />
              </View>
              <Text style={styles.txt}>{item.name}</Text>
            </TouchableOpacity>
          )}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#EEF2FF", overflow: "hidden" },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginTop: 6,
  },

  locationTitle: { fontSize: 16, fontWeight: "700", color: "#1e1b4b" },
  locationSub: { fontSize: 12, color: "#555" },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
    elevation: 2,
  },

  banner: {
    width: width - 32,
    aspectRatio: 16 / 9,
    borderRadius: 18,
    marginHorizontal: 16,
    marginVertical: 12,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    marginLeft: 16,
    marginVertical: 12,
    color: "#1e1b4b",
  },

  videoCard: {
    width: 220,
    marginLeft: 16,
    marginBottom: 12,
  },

  video: {
    width: "100%",
    height: 130,
    borderRadius: 12,
  },

  videoTitle: {
    marginTop: 6,
    fontWeight: "600",
    textAlign: "center",
  },

  card: {
    width: CARD_WIDTH,
    backgroundColor: "#fff",
    borderRadius: 18,
    marginBottom: 16,
    paddingVertical: 18,
    alignItems: "center",
    elevation: 5,
  },

  iconBox: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#e0e7ff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  img: { width: 42, height: 42, resizeMode: "contain" },

  txt: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1e1b4b",
    textAlign: "center",
    paddingHorizontal: 6,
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
