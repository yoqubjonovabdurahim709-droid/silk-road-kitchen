import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { getPreOrderDraft } from '../data/preOrderDraft';

export default function PreOrderScreen() {
  const { bookingId } = useLocalSearchParams<{ bookingId?: string }>();
  const draft = bookingId ? getPreOrderDraft(Number(bookingId)) : null;

  if (!draft || draft.items.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>No dishes in this pre-order yet.</Text>
        <TouchableOpacity accessibilityRole="button" style={styles.button} onPress={() => router.replace({ pathname: '/(tabs)/menu', params: { bookingId } })}>
          <Text style={styles.buttonText}>Back to Menu</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Pre-order</Text>
      {draft.items.map((orderItem, index) => (
        <View key={`${orderItem.menuItem.name}-${index}`} style={styles.itemRow}>
          <Text style={styles.itemText}>{orderItem.menuItem.name} × {orderItem.quantity}</Text>
        </View>
      ))}
      <TouchableOpacity accessibilityRole="button" style={styles.button} onPress={() => router.replace({ pathname: '/(tabs)/menu', params: { bookingId } })}>
        <Text style={styles.buttonText}>Add more dishes</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF8EE' },
  content: { padding: 20, paddingBottom: 36, gap: 12 },
  title: { color: '#3B2A20', fontSize: 28, fontWeight: '700', marginBottom: 8 },
  itemRow: { padding: 14, borderRadius: 10, backgroundColor: '#F0E1D0' },
  itemText: { color: '#3B2A20', fontSize: 18 },
  button: { minHeight: 56, paddingHorizontal: 16, backgroundColor: '#B5451B', borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: '#FFF8EE', fontSize: 18, fontWeight: '700' },
});
