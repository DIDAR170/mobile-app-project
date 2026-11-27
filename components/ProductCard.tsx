import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, radius } from '../constants/palette';
import { formatPrice, Product } from '../data/data';

export default function ProductCard({ item }: { item: Product }) {
  const router = useRouter();
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.9}
      onPress={() => router.push(`/product/${item.id}`)}
    >
      <View style={styles.image}>
        <Text style={styles.emoji}>{item.emoji}</Text>
      </View>
      <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
      <Text style={styles.price}>{formatPrice(item.price)}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%', margin: '1%', backgroundColor: colors.card, borderRadius: radius.md,
    padding: 10, borderWidth: 1, borderColor: colors.border,
  },
  image: {
    height: 120, borderRadius: radius.sm, backgroundColor: '#ECFDF5',
    alignItems: 'center', justifyContent: 'center',
  },
  emoji: { fontSize: 54 },
  name: { fontSize: 15, fontWeight: '600', color: colors.text, marginTop: 10 },
  price: { fontSize: 15, fontWeight: '700', color: colors.primaryDark, marginTop: 4 },
});
