import React, { useEffect, useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
} from "react-native";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const BACKEND_URL = "https://unaustere-inorganically-ronin.ngrok-free.dev";

export default function MyBookingsScreen({ navigation }) {
  const { token } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, [token]);

  const fetchOrders = async () => {
    try {
      console.log("MY BOOKINGS TOKEN:", token);
      const res = await axios.get(`${BACKEND_URL}/api/order/my`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log("MY BOOKINGS RESPONSE:", res.data);
      setOrders(res.data);
    } catch (e) {
      console.log("MY BOOKINGS ERROR:", e.response?.data || e.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>My Bookings</Text>
        <View style={styles.center}>
          <Text style={styles.empty}>No bookings yet.</Text>
          <Text style={styles.sub}>
            Looks like you haven’t experienced quality services yet.
          </Text>
          <TouchableOpacity
            style={styles.btn}
            onPress={() =>
              navigation.navigate("MainTabs", { screen: "Home" })
            }
          >
            <Text style={styles.btnText}>Explore our services</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Bookings</Text>

      <FlatList
        data={orders}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.row}>Order ID: {item.id}</Text>
            <Text style={styles.row}>Amount: ₹{item.totalAmount}</Text>
            <Text style={styles.row}>Status: {item.status}</Text>
            <Text style={styles.row}>
              Date: {item.createdAt?.split("T")[0]}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  empty: { fontSize: 18, fontWeight: "bold" },
  sub: { color: "gray", marginVertical: 10, textAlign: "center" },
  btn: { marginTop: 15 },
  btnText: { color: "#6c2bd9", fontWeight: "bold" },
  card: {
    backgroundColor: "#f4f4f4",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  row: { fontSize: 14, marginBottom: 4 },
});
