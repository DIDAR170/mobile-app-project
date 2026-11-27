import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Button from '../components/Button';
import { plans } from '../data/data';
import { colors, radius } from '../constants/palette';

export default function Subscription() {
  const router = useRouter();
  const [selected, setSelected] = useState('year');
  const goHome = () => router.replace('/shop');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Выберите тариф</Text>
        <Text style={styles.sub}>Первые 7 дней бесплатно, отменить можно в любой момент</Text>

        {plans.map((p) => {
          const active = p.id === selected;
          return (
            <TouchableOpacity key={p.id} activeOpacity={0.9} onPress={() => setSelected(p.id)}
              style={[styles.card, active && styles.cardActive]}>
              <View style={styles.cardTop}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.planTitle}>{p.title}</Text>
                  <Text style={styles.note}>{p.note}</Text>
                </View>
                <Text style={styles.price}>{p.price}</Text>
              </View>
              {active && p.features.map((f) => (
                <View key={f} style={styles.feature}>
                  <Ionicons name="checkmark-circle" size={18} color={colors.primary} />
                  <Text style={styles.featureText}>{f}</Text>
                </View>
              ))}
            </TouchableOpacity>
          );
        })}

        <Button title="Подписаться" onPress={goHome} style={{ marginTop: 12 }} />
        <TouchableOpacity onPress={goHome}>
          <Text style={styles.skip}>Пропустить</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 24, paddingTop: 40 },
  title: { fontSize: 28, fontWeight: '700', color: colors.text },
  sub: { fontSize: 15, color: colors.muted, marginTop: 8, marginBottom: 24 },
  card: {
    backgroundColor: colors.card, borderRadius: radius.md, padding: 16, marginBottom: 14,
    borderWidth: 1.5, borderColor: colors.border,
  },
  cardActive: { borderColor: colors.primary, backgroundColor: '#F0FDF9' },
  cardTop: { flexDirection: 'row', alignItems: 'center' },
  planTitle: { fontSize: 18, fontWeight: '700', color: colors.text },
  note: { fontSize: 13, color: colors.muted, marginTop: 2 },
  price: { fontSize: 18, fontWeight: '700', color: colors.primaryDark },
  feature: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  featureText: { marginLeft: 8, fontSize: 15, color: colors.text },
  skip: { textAlign: 'center', color: colors.muted, marginTop: 18, fontSize: 15 },
});
