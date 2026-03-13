import { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import API from '../services/api';

export default function CategoryScreen({ route, navigation }) {
  const { categoryId } = route.params;
  const [subCategories, setSubCategories] = useState([]);

  useEffect(() => {
    API.get(`/categories/${categoryId}/subcategories`)
      .then(res => setSubCategories(res.data));
  }, []);

  return (
    <View style={{ padding: 16 }}>
      {subCategories.map(item => (
        <TouchableOpacity
          key={item.id}
          onPress={() =>
            navigation.navigate('Services', { subCategoryId: item.id })
          }
        >
          <Text style={{ fontSize: 18, marginVertical: 10 }}>
            {item.name}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
