import { View, Text, Image, TouchableOpacity } from "react-native";

export default function CategoryCard({ item, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{ width: "30%", alignItems: "center", marginBottom: 20 }}
    >
      <Image
        source={item.image}
        style={{ width: 50, height: 50 }}
        resizeMode="contain"
      />
      <Text style={{ marginTop: 6, fontSize: 13, textAlign: "center" }}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );
}
