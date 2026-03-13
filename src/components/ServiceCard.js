import { TouchableOpacity, Text, Image, View } from "react-native";

export default function ServiceCard({ service, onPress }) {
  if (!service) return null;

  return (
    <TouchableOpacity onPress={onPress} style={{ padding: 12 }}>
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <Image source={service.image} style={{ width: 60, height: 60 }} />
        <Text style={{ marginLeft: 10, fontSize: 16 }}>{service.name}</Text>
      </View>
    </TouchableOpacity>
  );
}
