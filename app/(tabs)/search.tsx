import { useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Header from '../../components/Header';
import Button from '../../components/Button';
import ProductCard from '../../components/ProductCard';
import EmptyState from '../../components/EmptyState';
import { products, categories } from '../../data/data';
import { colors, radius } from '../../constants/palette';

const prices: { label: string; value: number | null }[] = [
  { label: 'Любая', value: null },
  { label: 'до 10 000 ₸', value: 10000 },
  { label: 'до 20 000 ₸', value: 20000 },
  { label: 'до 35 000 ₸', value: 35000 },
];

export default function Search() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Все');
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [open, setOpen] = useState(false);

  const results = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query.trim().toLowerCase()) &&
      (category === 'Все' || p.category === category) &&
      (maxPrice === null || p.price <= maxPrice)
  );
  const reset = () => { setQuery(''); setCategory('Все'); setMaxPrice(null); };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Поиск" back={false} />
      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={20} color={colors.muted} />
          <TextInput
            style={styles.input} placeholder="Найти товар" placeholderTextColor={colors.muted}
            value={query} onChangeText={setQuery}
          />
        </View>
        <TouchableOpacity style={styles.filterBtn} onPress={() => setOpen(true)}>
          <Ionicons name="options-outline" size={22} color="#fff" />
        </TouchableOpacity>
      </View>

      {results.length === 0 ? (
        <EmptyState emoji="🔍" title="Ничего не найдено" text="Попробуйте изменить запрос или фильтры"
          buttonTitle="Сбросить" onPress={reset} />
      ) : (
        <FlatList
          data={results} keyExtractor={(i) => i.id} numColumns={2}
          contentContainerStyle={{ padding: 10 }}
          renderItem={({ item }) => <ProductCard item={item} />}
        />
      )}

      <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
        <View style={styles.overlay}>
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>Фильтры</Text>

            <Text style={styles.label}>Категория</Text>
            <View style={styles.wrap}>
              {categories.map((c) => (
                <TouchableOpacity key={c} onPress={() => setCategory(c)}
                  style={[styles.chip, category === c && styles.chipActive]}>
                  <Text style={[styles.chipText, category === c && { color: '#fff' }]}>{c}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.label}>Цена</Text>
            <View style={styles.wrap}>
              {prices.map((p) => (
                <TouchableOpacity key={p.label} onPress={() => setMaxPrice(p.value)}
                  style={[styles.chip, maxPrice === p.value && styles.chipActive]}>
                  <Text style={[styles.chipText, maxPrice === p.value && { color: '#fff' }]}>{p.label}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Button title="Применить" onPress={() => setOpen(false)} style={{ marginTop: 24 }} />
            <TouchableOpacity onPress={reset}>
              <Text style={styles.reset}>Сбросить всё</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  searchRow: { flexDirection: 'row', paddingHorizontal: 16, paddingBottom: 8, gap: 10 },
  searchBox: {
    flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card,
    borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 12,
  },
  input: { flex: 1, paddingVertical: 12, paddingLeft: 8, fontSize: 16, color: colors.text },
  filterBtn: {
    width: 48, borderRadius: radius.md, backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: colors.card, padding: 24, borderTopLeftRadius: 24, borderTopRightRadius: 24 },
  sheetTitle: { fontSize: 22, fontWeight: '700', color: colors.text, marginBottom: 8 },
  label: { fontSize: 16, fontWeight: '600', color: colors.text, marginTop: 16, marginBottom: 10 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1.5,
    borderColor: colors.border, backgroundColor: colors.card,
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { fontSize: 14, color: colors.text },
  reset: { textAlign: 'center', color: colors.muted, marginTop: 14, fontSize: 15 },
});
