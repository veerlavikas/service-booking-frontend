import React, { useEffect, useState, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Alert,
} from "react-native";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const BACKEND_URL = "https://unaustere-inorganically-ronin.ngrok-free.dev";

export default function ManageAddressScreen({ navigation }) {
  const { token } = useContext(AuthContext);

  const [addresses, setAddresses] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [house, setHouse] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");

  useEffect(() => {
    if (token) fetchAddresses();
  }, [token]);

  const fetchAddresses = async () => {
    try {
      const res = await axios.get(`${BACKEND_URL}/api/address`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAddresses(res.data);
    } catch (err) {
      console.log("FETCH ADDRESS ERROR:", err.response?.data || err.message);
    }
  };

  const saveAddress = async () => {
    if (!house || !street || !city || !state || !pincode) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    try {
      await axios.post(
        `${BACKEND_URL}/api/address`,
        { house, street, city, state, pincode },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setHouse("");
      setStreet("");
      setCity("");
      setState("");
      setPincode("");
      setShowForm(false);
      fetchAddresses();
      Alert.alert("Success", "Address added");
    } catch (err) {
      Alert.alert("Error", "Could not save address");
    }
  };

  const selectedAddress = addresses.find((a) => a.id === selectedId);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select Address</Text>

      <FlatList
        data={addresses}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.card,
              selectedId === item.id && styles.selectedCard,
            ]}
            onPress={() => setSelectedId(item.id)}
          >
            <Text>{item.house}, {item.street}</Text>
            <Text>{item.city}, {item.state} - {item.pincode}</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text>No address added yet</Text>}
      />

      {selectedAddress && (
        <TouchableOpacity
          style={styles.useBtn}
          onPress={() => {
            navigation.navigate({
              name: "Checkout",
              params: { selectedAddress },
              merge: true,
            });
          }}
        >
          <Text style={styles.useText}>Use This Address</Text>
        </TouchableOpacity>
      )}

      {showForm ? (
        <View style={styles.form}>
          <TextInput placeholder="House" style={styles.input} value={house} onChangeText={setHouse} />
          <TextInput placeholder="Street" style={styles.input} value={street} onChangeText={setStreet} />
          <TextInput placeholder="City" style={styles.input} value={city} onChangeText={setCity} />
          <TextInput placeholder="State" style={styles.input} value={state} onChangeText={setState} />
          <TextInput placeholder="Pincode" style={styles.input} value={pincode} keyboardType="number-pad" onChangeText={setPincode} />

          <TouchableOpacity style={styles.saveBtn} onPress={saveAddress}>
            <Text style={styles.saveText}>Save Address</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity style={styles.add} onPress={() => setShowForm(true)}>
          <Text style={styles.addText}>+ Add another address</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 15 },
  card: { backgroundColor: "#f2f2f2", padding: 12, borderRadius: 10, marginBottom: 10 },
  selectedCard: { borderWidth: 2, borderColor: "#4f46e5", backgroundColor: "#eae8ff" },
  useBtn: { backgroundColor: "green", padding: 14, borderRadius: 12, alignItems: "center", marginVertical: 10 },
  useText: { color: "white", fontSize: 16, fontWeight: "600" },
  add: { paddingVertical: 15 },
  addText: { color: "#6c2bd9", fontSize: 16, fontWeight: "bold" },
  form: { marginTop: 15 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10, marginBottom: 10 },
  saveBtn: { backgroundColor: "#007AFF", padding: 14, borderRadius: 10, alignItems: "center" },
  saveText: { color: "white", fontSize: 16, fontWeight: "600" },
});
