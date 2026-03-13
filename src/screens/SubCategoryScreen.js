import { View, Text, FlatList, Image, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { servicesData } from "../utils/servicesData";
import PrimaryButton from "../components/PrimaryButton";

export default function SubCategoryScreen({ route, navigation }) {
  const { categoryId, title } = route.params || {};

  const categoryMap = {
    1: "ac",
    2: "cleaning",
    3: "plumber",
    4: "electrician",
    5: "carpenter",
  };

  const categoryKey = categoryMap[categoryId];
  const services = servicesData[categoryKey] || [];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#EEF2FF" }}>
      <View style={{ padding: 16 }}>
        <Text style={styles.heading}>{title || "Services"}</Text>

        <FlatList
          data={services}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={item.image} style={styles.image} />
              <Text style={styles.title}>{item.name}</Text>

              <PrimaryButton
                title="View Options"
                onPress={() =>
                  navigation.navigate("ServiceList", { service: item })
                }
              />
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  heading: { fontSize: 22, fontWeight: "700", marginBottom: 12 },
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
  title: { fontSize: 18, fontWeight: "700", marginBottom: 8 },
});
