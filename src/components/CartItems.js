import { View, Text, TouchableOpacity } from 'react-native';
import { COLORS } from '../utils/Constants';

export default function CartItem({ item, onRemove }) {
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 8,
        backgroundColor: '#fff',
        padding: 12,
        borderRadius: 8
      }}
    >
      <View>
        <Text style={{ fontWeight: 'bold' }}>
          {item.name}
        </Text>
        <Text>
          Qty: {item.quantity}
        </Text>
      </View>

      <View>
        <Text>₹{item.price * item.quantity}</Text>
        <TouchableOpacity onPress={() => onRemove(item.id)}>
          <Text style={{ color: COLORS.danger, marginTop: 4 }}>
            Remove
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
