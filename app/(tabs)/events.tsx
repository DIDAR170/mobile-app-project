import { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Header from '../../components/Header';
import EmptyState from '../../components/EmptyState';
import { events, eventCategories, formatPrice, EventItem } from '../../data/data';
import { colors, radius } from '../../constants/palette';

export default function Events() {
  const router = useRouter();
  const [category, setCategory] = useState('Все');
  const list = category === 'Все' ? events : events.filter((e) => e.category === category);

  const buy = (e: EventItem) => Alert.alert('Билет куплен', `${e.title}\n${e.date}`);

  return (
    <SafeAreaView style={styles.container}>
      <Header
        title="События" back={false}
        right={
          <TouchableOpacity onPress={() => router.push('/map')}>
            <Ionicons name="map-outline" size={26} color={colors.text} />
          </TouchableOpacity>
        }
      />

      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {eventCategories.map((c) => (
            <TouchableOpacity key={c} onPress={() => setCategory(c)}
              style={[styles.chip, category === c && styles.chipActive]}>
              <Text style={[styles.chipText, category === c && { color: '#fff' }]}>{c}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {list.length === 0 ? (
        <EmptyState emoji="🎟️" title="Событий пока нет" />
      ) : (
        <FlatList
          data={list} keyExtractor={(e) => e.id} contentContainerStyle={{ padding: 16 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cover}><Text style={styles.coverEmoji}>{item.emoji}</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.meta}>🗓 {item.date}</Text>
                <Text style={styles.meta}>📍 {item.place}</Text>
                <View style={styles.bottom}>
                  <Text style={styles.price}>{formatPrice(item.price)}</Text>
                  <TouchableOpacity style={styles.buy} onPress={() => buy(item)}>
                    <Text style={styles.buyText}>Купить билет</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  chips: { paddingHorizontal: 16, paddingBottom: 12, gap: 8 },
  chip: {
    paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1.5,
    borderColor: colors.border, backgroundColor: colors.card,
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { fontSize: 14, color: colors.text, fontWeight: '500' },
  card: {
    flexDirection: 'row', backgroundColor: colors.card, borderRadius: radius.md, padding: 12,
    marginBottom: 12, borderWidth: 1, borderColor: colors.border,
  },
  cover: {
    width: 80, borderRadius: radius.sm, backgroundColor: '#ECFDF5',
    alignItems: 'center', justifyContent: 'center', marginRight: 12,
  },
  coverEmoji: { fontSize: 38 },
  title: { fontSize: 16, fontWeight: '700', color: colors.text },
  meta: { fontSize: 13, color: colors.muted, marginTop: 3 },
  bottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 },
  price: { fontSize: 15, fontWeight: '700', color: colors.primaryDark },
  buy: { backgroundColor: colors.primary, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10 },
  buyText: { color: '#fff', fontSize: 13, fontWeight: '600' },
});
