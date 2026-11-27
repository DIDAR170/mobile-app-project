import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Button from '../components/Button';
import { colors, radius } from '../constants/palette';

const tags: string[] = ['Быстрая доставка', 'Качество', 'Удобное приложение', 'Цена', 'Поддержка'];

export default function Feedback() {
  const router = useRouter();
  const [stars, setStars] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const [comment, setComment] = useState('');

  const toggle = (t: string) =>
    setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));

  const send = () => {
    Alert.alert('Спасибо!', 'Ваш отзыв отправлен', [
      { text: 'Хорошо', onPress: () => router.replace('/shop') },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Заказ оформлен! 🎉</Text>
        <Text style={styles.sub}>Оцените ваш опыт</Text>

        <View style={styles.stars}>
          {[1, 2, 3, 4, 5].map((n) => (
            <TouchableOpacity key={n} onPress={() => setStars(n)}>
              <Ionicons name={n <= stars ? 'star' : 'star-outline'} size={40} color={colors.star} />
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.section}>Что понравилось?</Text>
        <View style={styles.tags}>
          {tags.map((t) => (
            <TouchableOpacity key={t} onPress={() => toggle(t)}
              style={[styles.tag, picked.includes(t) && styles.tagActive]}>
              <Text style={[styles.tagText, picked.includes(t) && { color: '#fff' }]}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.section}>Комментарий</Text>
        <TextInput
          style={styles.input} multiline placeholder="Расскажите подробнее..."
          placeholderTextColor={colors.muted} value={comment} onChangeText={setComment}
        />

        <Button title="Отправить" onPress={send} style={{ marginTop: 20 }} />
        <TouchableOpacity onPress={() => router.replace('/shop')}>
          <Text style={styles.skip}>Пропустить</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 24, paddingTop: 40 },
  title: { fontSize: 26, fontWeight: '700', color: colors.text, textAlign: 'center' },
  sub: { fontSize: 15, color: colors.muted, textAlign: 'center', marginTop: 8 },
  stars: { flexDirection: 'row', justifyContent: 'center', gap: 8, marginVertical: 24 },
  section: { fontSize: 17, fontWeight: '700', color: colors.text, marginBottom: 10, marginTop: 8 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: {
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1.5,
    borderColor: colors.border, backgroundColor: colors.card,
  },
  tagActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  tagText: { fontSize: 14, color: colors.text },
  input: {
    backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md,
    padding: 14, minHeight: 100, textAlignVertical: 'top', fontSize: 15, color: colors.text,
  },
  skip: { textAlign: 'center', color: colors.muted, marginTop: 16, fontSize: 15 },
});
