import { useRef, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, radius } from '../constants/palette';

type Slide = { id: string; emoji: string; title: string; text: string };

const slides: Slide[] = [
  { id: '1', emoji: '🚀', title: 'Добро пожаловать', text: 'Создавай и управляй проектами в одном приложении' },
  { id: '2', emoji: '🛍️', title: 'Магазин и события', text: 'Покупай товары и находи интересные события рядом' },
  { id: '3', emoji: '💬', title: 'Общайся', text: 'Переписывайся в чатах и оставляй отзывы' },
];

export default function Onboarding() {
  const { width } = useWindowDimensions();
  const router = useRouter();
  const listRef = useRef<FlatList<Slide>>(null);
  const [index, setIndex] = useState(0);
  const isLast = index === slides.length - 1;

  const next = () => {
    if (isLast) router.replace('/login');
    else listRef.current?.scrollToIndex({ index: index + 1 });
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={listRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onMomentumScrollEnd={(e) => setIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <View style={styles.imageBox}>
              <Text style={styles.emoji}>{item.emoji}</Text>
            </View>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.text}>{item.text}</Text>
          </View>
        )}
      />

      <View style={styles.dots}>
        {slides.map((s, i) => (
          <View key={s.id} style={[styles.dot, i === index && styles.dotActive]} />
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={next}>
        <Text style={styles.buttonText}>{isLast ? 'Начать' : 'Далее'}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.replace('/login')}>
        <Text style={styles.skip}>Пропустить</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, paddingBottom: 40 },
  slide: { alignItems: 'center', justifyContent: 'center', padding: 32 },
  imageBox: {
    width: 240, height: 240, borderRadius: radius.lg * 2, backgroundColor: colors.card,
    alignItems: 'center', justifyContent: 'center', marginBottom: 32,
    borderWidth: 1, borderColor: colors.border,
  },
  emoji: { fontSize: 100 },
  title: { fontSize: 26, fontWeight: '700', color: colors.text, textAlign: 'center' },
  text: { fontSize: 16, color: colors.muted, textAlign: 'center', marginTop: 12 },
  dots: { flexDirection: 'row', justifyContent: 'center', marginBottom: 24 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.border, marginHorizontal: 4 },
  dotActive: { width: 24, backgroundColor: colors.primary },
  button: {
    backgroundColor: colors.primary, marginHorizontal: 24, paddingVertical: 16,
    borderRadius: radius.md, alignItems: 'center',
  },
  buttonText: { color: '#fff', fontSize: 17, fontWeight: '600' },
  skip: { textAlign: 'center', color: colors.muted, marginTop: 16, fontSize: 15 },
});
