import { ComponentProps, ReactNode, useState } from 'react';
import { View, Text, Switch, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Header from '../../components/Header';
import { colors, radius } from '../../constants/palette';

type IconName = ComponentProps<typeof Ionicons>['name'];

type RowProps = {
  icon: IconName;
  title: string;
  right?: ReactNode;
  onPress?: () => void;
};

function Row({ icon, title, right, onPress }: RowProps) {
  return (
    <TouchableOpacity style={styles.row} onPress={onPress} disabled={!onPress} activeOpacity={0.7}>
      <Ionicons name={icon} size={22} color={colors.primary} />
      <Text style={styles.rowText}>{title}</Text>
      {right}
    </TouchableOpacity>
  );
}

export default function Settings() {
  const router = useRouter();
  const [notifications, setNotifications] = useState(true);
  const [sounds, setSounds] = useState(false);

  const arrow = <Ionicons name="chevron-forward" size={20} color={colors.muted} />;

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Настройки" back={false} />
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View style={styles.profile}>
          <View style={styles.avatar}><Text style={{ fontSize: 34 }}>🙂</Text></View>
          <Text style={styles.name}>Мой профиль</Text>
          <Text style={styles.email}>user@example.com</Text>
        </View>

        <View style={styles.group}>
          <Row icon="notifications-outline" title="Уведомления"
            right={<Switch value={notifications} onValueChange={setNotifications} trackColor={{ true: colors.primary }} />} />
          <Row icon="volume-high-outline" title="Звуки"
            right={<Switch value={sounds} onValueChange={setSounds} trackColor={{ true: colors.primary }} />} />
          <Row icon="language-outline" title="Язык" right={<Text style={styles.value}>Русский</Text>} />
        </View>

        <View style={styles.group}>
          <Row icon="diamond-outline" title="Подписка" right={arrow} onPress={() => router.push('/subscription')} />
          <Row icon="shield-checkmark-outline" title="Конфиденциальность" right={arrow}
            onPress={() => Alert.alert('Конфиденциальность', 'Здесь будет политика конфиденциальности')} />
          <Row icon="information-circle-outline" title="О приложении" right={arrow}
            onPress={() => Alert.alert('О приложении', 'Версия 1.0.0')} />
        </View>

        <TouchableOpacity style={styles.logout} onPress={() => router.replace('/')}>
          <Ionicons name="log-out-outline" size={22} color={colors.danger} />
          <Text style={styles.logoutText}>Выйти</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  profile: { alignItems: 'center', marginBottom: 20 },
  avatar: {
    width: 80, height: 80, borderRadius: 40, backgroundColor: '#D1FAE5',
    alignItems: 'center', justifyContent: 'center',
  },
  name: { fontSize: 20, fontWeight: '700', color: colors.text, marginTop: 10 },
  email: { fontSize: 14, color: colors.muted, marginTop: 2 },
  group: {
    backgroundColor: colors.card, borderRadius: radius.md, marginBottom: 16,
    borderWidth: 1, borderColor: colors.border,
  },
  row: {
    flexDirection: 'row', alignItems: 'center', padding: 16,
    borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border,
  },
  rowText: { flex: 1, marginLeft: 12, fontSize: 16, color: colors.text },
  value: { color: colors.muted, fontSize: 15 },
  logout: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 16,
    backgroundColor: colors.card, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border,
  },
  logoutText: { marginLeft: 8, fontSize: 16, fontWeight: '600', color: colors.danger },
});
