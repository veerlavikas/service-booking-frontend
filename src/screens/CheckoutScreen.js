import React, { useContext, useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  Animated,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import axios from "axios";
import * as WebBrowser from "expo-web-browser";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

const BACKEND_URL = "https://unaustere-inorganically-ronin.ngrok-free.dev";

export default function CheckoutScreen({ navigation, route }) {
  const { cartItems, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);

  const [selectedAddress, setSelectedAddress] = useState(null);
  const [loading, setLoading] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  // ✅ FIXED: use real prices
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + (item.price || 0),
    0
  );

  useEffect(() => {
    if (route?.params?.selectedAddress) {
      setSelectedAddress(route.params.selectedAddress);
      navigation.setParams({ selectedAddress: undefined });
    }
  }, [route?.params]);

  const animateButton = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.95, duration: 100, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 100, useNativeDriver: true }),
    ]).start();
  };

  const goToAddress = () => {
    navigation.push("MainTabs", {
      screen: "Account",
      params: { screen: "ManageAddress" },
    });
  };

  const payNow = async () => {
    if (cartItems.length === 0) {
      Alert.alert("Cart Empty", "Please add services first");
      return;
    }

    if (!selectedAddress) {
      Alert.alert("Address Required", "Please select an address", [
        {
          text: "Select Address",
          onPress: () =>
            navigation.push("MainTabs", {
              screen: "Account",
              params: { screen: "ManageAddress" },
            }),
        },
      ]);
      return;
    }

    try {
      setLoading(true);

      // 1) Create order
      const orderRes = await axios.post(`${BACKEND_URL}/api/order/create`, {
        email: user.email,
        amount: totalAmount,
        addressId: selectedAddress.id,
      });

      const dbOrderId = orderRes.data.id;

      // 2) Create Razorpay link
      const payRes = await axios.post(
        `${BACKEND_URL}/api/payment/create/${dbOrderId}?amount=${totalAmount}`
      );

      const checkoutUrl = payRes.data.checkoutUrl;

      if (!checkoutUrl) {
        Alert.alert("Error", "Payment link not generated");
        return;
      }

      await WebBrowser.openBrowserAsync(checkoutUrl);

      await axios.post(`${BACKEND_URL}/api/payment/confirm`, {
        orderId: dbOrderId,
      });

      Alert.alert("Success", "Order placed!");
      navigation.navigate("MainTabs", {
        screen: "Account",
        params: { screen: "MyBookings" },
      });

      clearCart();
    } catch (err) {
      console.log("PAYMENT ERROR:", err.response?.data || err.message);
      Alert.alert("Error", "Could not start payment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Checkout</Text>

      {selectedAddress && (
        <View style={styles.card}>
          <Text style={{ fontWeight: "600" }}>Deliver To:</Text>
          <Text>{selectedAddress.house}, {selectedAddress.street}</Text>
          <Text>{selectedAddress.city}, {selectedAddress.state} - {selectedAddress.pincode}</Text>
          <TouchableOpacity onPress={goToAddress}>
            <Text style={{ color: "#007AFF", marginTop: 5 }}>Change Address</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.card}>
        <Text style={styles.amountLabel}>Total Amount</Text>
        <Text style={styles.amountText}>₹{totalAmount}</Text>
        <Text style={styles.subText}>{cartItems.length} services selected</Text>
      </View>

      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <TouchableOpacity
          style={styles.payBtn}
          onPress={() => {
            animateButton();
            payNow();
          }}
          disabled={loading}
        >
          <Text style={styles.payText}>{loading ? "Processing..." : "Pay Now"}</Text>
        </TouchableOpacity>
      </Animated.View>

      <Text style={styles.note}>You will be securely redirected to Razorpay</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F8F8", alignItems: "center", paddingTop: 20 },
  title: { fontSize: 28, fontWeight: "700", marginBottom: 25 },
  card: { width: "85%", backgroundColor: "#fff", padding: 25, borderRadius: 20, elevation: 5, marginBottom: 20 },
  amountLabel: { fontSize: 16, color: "#777" },
  amountText: { fontSize: 34, fontWeight: "700" },
  subText: { marginTop: 8, color: "#666" },
  payBtn: { backgroundColor: "#007AFF", paddingVertical: 15, paddingHorizontal: 80, borderRadius: 50 },
  payText: { color: "white", fontSize: 20, fontWeight: "600" },
  note: { marginTop: 25, color: "#888", fontSize: 13 },
});
