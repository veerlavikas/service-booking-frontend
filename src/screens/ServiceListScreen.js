import { useContext } from "react";
import { View, Text, FlatList, Image, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CartContext } from "../context/CartContext";
import PrimaryButton from "../components/PrimaryButton";
import { useNavigation } from "@react-navigation/native";

export default function ServiceListScreen({ route }) {
  const { addToCart } = useContext(CartContext);
  const navigation = useNavigation();
  const service = route.params?.service;

  if (!service?.subServices) {
    return (
      <SafeAreaView style={styles.center}>
        <Text>No services available</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#EEF2FF" }}>
      <FlatList
        data={service.subServices}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
  <View style={styles.card}>
    {/* Use subService image */}
    <Image source={item.image} style={styles.image} />

    <Text style={styles.title}>{item.name}</Text>
    <Text style={styles.desc}>{item.desc}</Text>
    <Text style={styles.price}>₹ {item.price}</Text>

    <PrimaryButton
      title="Add to Cart"
      onPress={() => {
        addToCart(item);
        navigation.navigate("Cart");
      }}
    />
  </View>
)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginBottom: 16,
    padding: 12,
    elevation: 4,
  },
  image: {
  width: "100%",
  height: 180,
  borderRadius: 12,
  marginBottom: 8,
  resizeMode: "contain",   // fills nicely without distortion
},

  title: { fontSize: 18, fontWeight: "700" },
  desc: { color: "#555", marginVertical: 4 },
  price: { fontWeight: "700", marginBottom: 8 },
});
