import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Marker } from 'react-native-maps';
import Header from '../components/Header';
import { places, Place } from '../data/data';
import { colors, radius } from '../constants/palette';

export default function MapScreen() {
  const [selected, setSelected] = useState<Place | null>(places[0]);

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Карта" />
      <View style={{ flex: 1 }}>
        <MapView
          style={StyleSheet.absoluteFill}
          initialRegion={{ latitude: 43.2389, longitude: 76.9100, latitudeDelta: 0.1, longitudeDelta: 0.1 }}
        >
          {places.map((p) => (
            <Marker
              key={p.id}
              coordinate={{ latitude: p.latitude, longitude: p.longitude }}
              title={p.name}
              pinColor={colors.primary}
              onPress={() => setSelected(p)}
            />
          ))}
        </MapView>

        {selected && (
          <View style={styles.card}>
            <Text style={styles.name}>{selected.name}</Text>
            <Text style={styles.address}>📍 {selected.address}</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  card: {
    position: 'absolute', left: 16, right: 16, bottom: 24, backgroundColor: colors.card,
    borderRadius: radius.md, padding: 16, elevation: 4,
  },
  name: { fontSize: 18, fontWeight: '700', color: colors.text },
  address: { fontSize: 14, color: colors.muted, marginTop: 4 },
});
