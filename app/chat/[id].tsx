import { useRef, useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Header from '../../components/Header';
import { chats, Message } from '../../data/data';
import { colors, radius } from '../../constants/palette';

export default function ChatRoom() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const chat = chats.find((c) => c.id === id);
  const listRef = useRef<FlatList<Message>>(null);
  const [messages, setMessages] = useState<Message[]>(chat ? chat.messages : []);
  const [text, setText] = useState('');

  const send = () => {
    const value = text.trim();
    if (!value) return;
    setMessages((m) => [...m, { id: String(Date.now()), text: value, mine: true }]);
    setText('');
    setTimeout(() => {
      setMessages((m) => [...m, { id: String(Date.now() + 1), text: 'Принято 👍', mine: false }]);
    }, 900);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title={chat ? chat.name : 'Чат'} />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(m) => m.id}
          contentContainerStyle={{ padding: 16 }}
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
          renderItem={({ item }) => (
            <View style={[styles.bubble, item.mine ? styles.mine : styles.theirs]}>
              <Text style={[styles.msg, item.mine && { color: '#fff' }]}>{item.text}</Text>
            </View>
          )}
        />
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input} placeholder="Сообщение" placeholderTextColor={colors.muted}
            value={text} onChangeText={setText} onSubmitEditing={send}
          />
          <TouchableOpacity style={styles.send} onPress={send}>
            <Ionicons name="send" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  bubble: { maxWidth: '78%', padding: 12, borderRadius: radius.md, marginBottom: 8 },
  mine: { alignSelf: 'flex-end', backgroundColor: colors.primary, borderBottomRightRadius: 4 },
  theirs: { alignSelf: 'flex-start', backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderBottomLeftRadius: 4 },
  msg: { fontSize: 15, color: colors.text },
  inputRow: {
    flexDirection: 'row', alignItems: 'center', padding: 10, gap: 10,
    backgroundColor: colors.card, borderTopWidth: 1, borderTopColor: colors.border,
  },
  input: {
    flex: 1, backgroundColor: colors.background, borderRadius: 22, paddingHorizontal: 16,
    paddingVertical: 10, fontSize: 15, color: colors.text,
  },
  send: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
});
