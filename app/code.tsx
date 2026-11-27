import { useRef, useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Header from '../components/Header';
import Button from '../components/Button';
import { colors, radius } from '../constants/palette';

export default function Code() {
  const router = useRouter();
  const inputRef = useRef<TextInput>(null);
  const [code, setCode] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <Header title="" />
      <View style={styles.content}>
        <Text style={styles.title}>Введите код</Text>
        <Text style={styles.sub}>Мы отправили 4-значный код на вашу почту (демо: подойдёт любой код)</Text>

        <TextInput
          ref={inputRef} value={code} autoFocus maxLength={4} keyboardType="number-pad"
          onChangeText={(t) => setCode(t.replace(/\D/g, '').slice(0, 4))}
          style={styles.hidden}
        />
        <TouchableOpacity activeOpacity={1} style={styles.row} onPress={() => inputRef.current?.focus()}>
          {[0, 1, 2, 3].map((i) => (
            <View key={i} style={[styles.box, code.length === i && styles.boxActive]}>
              <Text style={styles.digit}>{code[i] || ''}</Text>
            </View>
          ))}
        </TouchableOpacity>

        <Button
          title="Подтвердить"
          onPress={() => router.replace('/subscription')}
          style={[{ marginTop: 32 }, code.length < 4 && { opacity: 0.5 }]}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 24 },
  title: { fontSize: 26, fontWeight: '700', color: colors.text },
  sub: { fontSize: 15, color: colors.muted, marginTop: 8, marginBottom: 32 },
  hidden: { position: 'absolute', opacity: 0, height: 1, width: 1 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  box: {
    width: 70, height: 70, borderRadius: radius.md, backgroundColor: colors.card,
    borderWidth: 1.5, borderColor: colors.border, alignItems: 'center', justifyContent: 'center',
  },
  boxActive: { borderColor: colors.primary },
  digit: { fontSize: 28, fontWeight: '700', color: colors.text },
});
