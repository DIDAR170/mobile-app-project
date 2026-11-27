import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Header from '../../components/Header';
import CartButton from '../../components/CartButton';
import Button from '../../components/Button';
import EmptyState from '../../components/EmptyState';
import { useCart } from '../../context/CartContext';
import { products, formatPrice } from '../../data/data';
import { colors, radius } from '../../constants/palette';

export default function ProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { add } = useCart();
  const product = products.find((p) => p.id === id);
  const [size, setSize] = useState<string>(product?.sizes[0] ?? '');

  if (!product) {
    return (
      <SafeAreaView style={styles.container}>
        <Header title="Товар" />
        <EmptyState emoji="😕" title="Товар не найден" />
      </SafeAreaView>
    );
  }

  const addToCart = () => {
    add(product, size);
    Alert.alert('Добавлено', `${product.name} в корзине`);
  };
  const buyNow = () => {
    add(product, size);
    router.push('/checkout');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Товар" right={<CartButton />} />
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View style={styles.image}><Text style={styles.emoji}>{product.emoji}</Text></View>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>{formatPrice(product.price)}</Text>
        <Text style={styles.desc}>{product.desc}</Text>

        <Text style={styles.label}>Размер</Text>
        <View style={styles.sizes}>
          {product.sizes.map((s) => (
            <TouchableOpacity key={s} onPress={() => setSize(s)}
              style={[styles.size, size === s && styles.sizeActive]}>
              <Text style={[styles.sizeText, size === s && { color: '#fff' }]}>{s}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <View style={styles.bottom}>
        <Button title="В корзину" variant="outline" onPress={addToCart} style={{ flex: 1 }} />
        <Button title="Купить" onPress={buyNow} style={{ flex: 1 }} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  image: {
    height: 260, borderRadius: radius.lg, backgroundColor: '#ECFDF5',
    alignItems: 'center', justifyContent: 'center',
  },
  emoji: { fontSize: 120 },
  name: { fontSize: 24, fontWeight: '700', color: colors.text, marginTop: 20 },
  price: { fontSize: 22, fontWeight: '700', color: colors.primaryDark, marginTop: 6 },
  desc: { fontSize: 15, color: colors.muted, marginTop: 12, lineHeight: 22 },
  label: { fontSize: 16, fontWeight: '600', color: colors.text, marginTop: 20, marginBottom: 10 },
  sizes: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  size: {
    minWidth: 52, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 12, borderWidth: 1.5,
    borderColor: colors.border, backgroundColor: colors.card, alignItems: 'center',
  },
  sizeActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  sizeText: { fontSize: 15, fontWeight: '600', color: colors.text },
  bottom: {
    flexDirection: 'row', gap: 12, padding: 16, backgroundColor: colors.card,
    borderTopWidth: 1, borderTopColor: colors.border,
  },
});
