import { TouchableOpacity, Text } from 'react-native';
import { COLORS } from '../utils/Constants';

export default function PrimaryButton({ title, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: COLORS.primary,
        padding: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginVertical: 10
      }}
    >
      <Text style={{ color: '#fff', fontSize: 16 }}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}
