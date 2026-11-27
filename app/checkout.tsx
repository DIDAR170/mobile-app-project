import { ComponentProps, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/data';
import { colors, radius } from '../constants/palette';

type IconName = ComponentProps<typeof Ionicons>['name'];

const methods: { id: string; title: string; icon: IconName }[] = [
  { id: 'card', title: 'Банковская карта', icon: 'card-outline' },
  { id: 'kaspi', title: 'Kaspi QR', icon: 'qr-code-outline' },
  { id: 'cash', title: 'Наличными при получении', icon: 'cash-outline' },
];

export default function Checkout() {
  const router = useRouter();
  const { items, remove, clear, total } = useCart();
  const [method, setMethod] = useState('card');

  const pay = () => {
    clear();
    router.replace('/feedback');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Корзина" />
      {items.length === 0 ? (
        <EmptyState
          emoji="🛒" title="Корзина пуста" text="Добавьте товары из магазина"
          buttonTitle="В магазин" onPress={() => router.replace('/shop')}
        />
      ) : (
        <>
          <FlatList
            data={items}
            keyExtractor={(i) => i.key}
            contentContainerStyle={{ padding: 16 }}
            renderItem={({ item }) => (
              <View style={styles.item}>
                <Text style={styles.emoji}>{item.emoji}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.meta}>Размер: {item.size}</Text>
                </View>
                <Text style={styles.price}>{formatPrice(item.price)}</Text>
                <TouchableOpacity onPress={() => remove(item.key)} style={{ marginLeft: 10 }}>
                  <Ionicons name="trash-outline" size={20} color={colors.danger} />
                </TouchableOpacity>
              </View>
            )}
            ListFooterComponent={
              <View style={{ marginTop: 12 }}>
                <Text style={styles.section}>Способ оплаты</Text>
                {methods.map((m) => (
                  <TouchableOpacity key={m.id} onPress={() => setMethod(m.id)}
                    style={[styles.method, method === m.id && styles.methodActive]}>
                    <Ionicons name={m.icon} size={22} color={method === m.id ? colors.primary : colors.muted} />
                    <Text style={styles.methodText}>{m.title}</Text>
                    {method === m.id && <Ionicons name="checkmark-circle" size={22} color={colors.primary} />}
                  </TouchableOpacity>
                ))}
              </View>
            }
          />
          <View style={styles.bottom}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Итого</Text>
              <Text style={styles.totalValue}>{formatPrice(total)}</Text>
            </View>
            <Button title="Оплатить" onPress={pay} />
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  item: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, borderRadius: radius.md,
    padding: 12, marginBottom: 10, borderWidth: 1, borderColor: colors.border,
  },
  emoji: { fontSize: 34, marginRight: 12 },
  name: { fontSize: 15, fontWeight: '600', color: colors.text },
  meta: { fontSize: 13, color: colors.muted, marginTop: 2 },
  price: { fontSize: 15, fontWeight: '700', color: colors.primaryDark },
  section: { fontSize: 17, fontWeight: '700', color: colors.text, marginBottom: 10 },
  method: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, borderRadius: radius.md,
    padding: 14, marginBottom: 10, borderWidth: 1.5, borderColor: colors.border,
  },
  methodActive: { borderColor: colors.primary },
  methodText: { flex: 1, marginLeft: 12, fontSize: 15, color: colors.text },
  bottom: { padding: 16, backgroundColor: colors.card, borderTopWidth: 1, borderTopColor: colors.border },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  totalLabel: { fontSize: 16, color: colors.muted },
  totalValue: { fontSize: 20, fontWeight: '700', color: colors.text },
});
