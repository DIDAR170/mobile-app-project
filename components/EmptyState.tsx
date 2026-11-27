import { View, Text, StyleSheet } from 'react-native';
import Button from './Button';
import { colors } from '../constants/palette';

type Props = {
  emoji?: string;
  title: string;
  text?: string;
  buttonTitle?: string;
  onPress?: () => void;
};

export default function EmptyState({ emoji = '📭', title, text, buttonTitle, onPress }: Props) {
  return (
    <View style={styles.box}>
      <Text style={styles.emoji}>{emoji}</Text>
      <Text style={styles.title}>{title}</Text>
      {text ? <Text style={styles.text}>{text}</Text> : null}
      {buttonTitle && onPress ? (
        <Button title={buttonTitle} onPress={onPress} style={{ marginTop: 20, paddingHorizontal: 32 }} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  emoji: { fontSize: 64 },
  title: { fontSize: 20, fontWeight: '700', color: colors.text, marginTop: 12, textAlign: 'center' },
  text: { fontSize: 15, color: colors.muted, marginTop: 8, textAlign: 'center' },
});
