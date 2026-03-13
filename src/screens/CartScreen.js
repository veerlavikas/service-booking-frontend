import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useContext, useEffect, useRef, useState } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigation } from "@react-navigation/native";

const { width } = Dimensions.get("window");

const offers = [
  { id: 1, title: "Credit Card Offer", img: require("../assets/offers/cc_offer.jpg") },
  { id: 2, title: "Paytm Cashback", img: require("../assets/offers/paytm_offer.jpg") },
];

export default function CartScreen() {
  const { cartItems, removeFromCart, clearCart } = useContext(CartContext);
  const navigation = useNavigation();

  const totalAmount = cartItems.reduce((sum, i) => sum + (i.price || 0), 0);

  const offerRef = useRef(null);
  const [offerIndex, setOfferIndex] = useState(0);

  useEffect(() => {
    if (!cartItems.length) return;
    const timer = setInterval(() => {
      const next = (offerIndex + 1) % offers.length;
      offerRef.current?.scrollToIndex({ index: next, animated: true });
      setOfferIndex(next);
    }, 3000);
    return () => clearInterval(timer);
  }, [offerIndex, cartItems.length]);

  /* ================= EMPTY CART UI ================= */

  if (!cartItems.length) {
    return (
      <SafeAreaView style={styles.emptyContainer}>
        <Image
          source={require("../assets/images/empty.jpg")}
          style={styles.emptyImg}
        />
        <Text style={styles.emptyTitle}>YOUR CART IS EMPTY</Text>
        <Text style={styles.emptySub}>
          Your cart is ready to roll, but it's feeling a bit empty without some stylish finds.
        </Text>

        <TouchableOpacity
          style={styles.startBtn}
          onPress={() => navigation.navigate("MainTabs", { screen: "Home" })}
        >
          <Text style={styles.startText}>EXPLORE SERVICES</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  /* ================= NORMAL CART UI ================= */

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>My Cart</Text>

      <FlatList
        data={cartItems}
        keyExtractor={(item, i) => i.toString()}
        contentContainerStyle={{ paddingBottom: 260 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={item.image} style={styles.img} />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>₹ {item.price}</Text>
            </View>
            <TouchableOpacity onPress={() => removeFromCart(item)}>
              <Text style={styles.remove}>Remove</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      {/* ============ STICKY BOTTOM ============ */}

      <View style={styles.bottomBox}>
        {/* Total */}
        <View style={styles.totalRow}>
          <Text style={styles.totalText}>Total</Text>
          <Text style={styles.totalPrice}>₹ {totalAmount}</Text>
        </View>

        {/* Offers */}
        <FlatList
          ref={offerRef}
          data={offers}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.offerCard}>
              <Image source={item.img} style={styles.offerImg} />
              <View style={styles.offerOverlay}>
                <Text style={styles.offerText}>{item.title}</Text>
                <TouchableOpacity style={styles.applyBtn}>
                  <Text style={styles.applyText}>Apply</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />

        {/* Checkout */}
        <TouchableOpacity
          style={styles.checkoutBtn}
          onPress={() => navigation.navigate("Checkout")}
        >
          <Text style={styles.checkoutText}>Proceed to Checkout</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={clearCart}>
          <Text style={styles.clear}>Clear Cart</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#EEF2FF", padding: 16 },

  heading: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 10,
    color: "#1e1b4b",
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 10,
    marginBottom: 10,
    elevation: 3,
    alignItems: "center",
  },

  img: { width: 60, height: 60, borderRadius: 10 },

  name: { fontSize: 16, fontWeight: "600", color: "#1e1b4b" },
  price: { color: "#444", marginTop: 4 },
  remove: { color: "red", fontWeight: "600" },

  /* ===== Empty cart ===== */

  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#fff",
  },

  emptyImg: { width: 220, height: 220, resizeMode: "contain", marginBottom: 20 },

  emptyTitle: { fontSize: 20, fontWeight: "700", marginBottom: 8 },

  emptySub: {
    textAlign: "center",
    color: "#666",
    marginBottom: 30,
    lineHeight: 20,
  },

  startBtn: {
    backgroundColor: "#000",
    paddingVertical: 14,
    paddingHorizontal: 50,
    borderRadius: 6,
  },

  startText: { color: "#fff", fontWeight: "700" },

  /* ===== Bottom sticky ===== */

  bottomBox: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    padding: 12,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation: 20,
  },

  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  totalText: { fontSize: 16, color: "#555" },
  totalPrice: { fontSize: 18, fontWeight: "700" },

  offerCard: {
    width: width - 40,
    height: 110,
    borderRadius: 14,
    overflow: "hidden",
    marginBottom: 10,
  },

  offerImg: { width: "100%", height: "100%" },

  offerOverlay: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 8,
    backgroundColor: "rgba(0,0,0,0.4)",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  offerText: { color: "#fff", fontWeight: "700" },

  applyBtn: {
    backgroundColor: "#4f46e5",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },

  applyText: { color: "#fff", fontSize: 12 },

  checkoutBtn: {
    backgroundColor: "#4f46e5",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },

  checkoutText: { color: "#fff", fontWeight: "700", fontSize: 16 },

  clear: {
    textAlign: "center",
    marginTop: 8,
    color: "#666",
  },
});
