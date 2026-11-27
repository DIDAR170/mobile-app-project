import { useState } from 'react';
import { Text, TextInput, StyleSheet, KeyboardAvoidingView, Platform, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Button from '../components/Button';
import { colors, radius } from '../constants/palette';

export default function Login() {
  const router = useRouter();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const isLogin = mode === 'login';

  const submit = () => {
    if (!email.includes('@') || password.length < 6) {
      Alert.alert('Проверьте данные', 'Введите email и пароль (минимум 6 символов)');
      return;
    }
    router.push('/code');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>{isLogin ? 'Добро пожаловать!' : 'Создать аккаунт'}</Text>
          <Text style={styles.sub}>{isLogin ? 'Войдите, чтобы продолжить' : 'Заполните данные для регистрации'}</Text>

          {!isLogin && (
            <TextInput style={styles.input} placeholder="Имя" placeholderTextColor={colors.muted} value={name} onChangeText={setName} />
          )}
          <TextInput
            style={styles.input} placeholder="Email" placeholderTextColor={colors.muted}
            autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail}
          />
          <TextInput
            style={styles.input} placeholder="Пароль" placeholderTextColor={colors.muted}
            secureTextEntry value={password} onChangeText={setPassword}
          />

          <Button title={isLogin ? 'Войти' : 'Зарегистрироваться'} onPress={submit} style={{ marginTop: 8 }} />

          <TouchableOpacity onPress={() => setMode(isLogin ? 'register' : 'login')}>
            <Text style={styles.switch}>
              {isLogin ? 'Нет аккаунта? ' : 'Уже есть аккаунт? '}
              <Text style={{ color: colors.primary, fontWeight: '600' }}>{isLogin ? 'Регистрация' : 'Войти'}</Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 24, paddingTop: 60 },
  title: { fontSize: 28, fontWeight: '700', color: colors.text },
  sub: { fontSize: 15, color: colors.muted, marginTop: 8, marginBottom: 28 },
  input: {
    backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md,
    paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: colors.text, marginBottom: 14,
  },
  switch: { textAlign: 'center', color: colors.muted, marginTop: 24, fontSize: 15 },
});
