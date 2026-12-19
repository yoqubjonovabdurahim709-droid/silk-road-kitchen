import { useEffect, useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { getBooking, type Booking } from '../data/bookings';
import { formatPrice } from '../data/menu';

export default function BookingConfirmedScreen() {
  const { bookingId } = useLocalSearchParams<{ bookingId?: string }>();
  const [booking, setBooking] = useState<Booking | null>(null);

  useEffect(() => {
    if (bookingId) getBooking(Number(bookingId)).then(setBooking);
  }, [bookingId]);

  if (!booking?.preOrder) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Loading booking confirmation…</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Booking confirmed</Text>
      <Text style={styles.bookingNumber}>Booking #{booking.id}</Text>
      <Text style={styles.detail}>{booking.date} · {booking.time}</Text>
      <Text style={styles.detail}>For {booking.guests} guests</Text>
      <Text style={styles.sectionTitle}>Pre-order</Text>
      {booking.preOrder.items.map((item, index) => (
        <View key={`${item.menuItem.name}-${index}`} style={styles.itemRow}>
          <Text style={styles.detail}>{item.menuItem.name} × {item.quantity}</Text>
          <Text style={styles.detail}>{formatPrice(item.menuItem.price * item.quantity)}</Text>
        </View>
      ))}
      <Text style={styles.total}>Total: {formatPrice(booking.preOrder.total)}</Text>
      <TouchableOpacity accessibilityRole="button" style={styles.button} onPress={() => router.replace('/(tabs)/menu')}>
        <Text style={styles.buttonText}>Back to Menu</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF8EE' },
  content: { padding: 20, paddingBottom: 36, gap: 12 },
  title: { color: '#3B2A20', fontSize: 30, fontWeight: '700' },
  bookingNumber: { color: '#3B2A20', fontSize: 24, fontWeight: '700' },
  sectionTitle: { color: '#3B2A20', fontSize: 22, fontWeight: '700', marginTop: 8 },
  detail: { color: '#3B2A20', fontSize: 18 },
  itemRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 12, padding: 12, borderRadius: 10, backgroundColor: '#F0E1D0' },
  total: { color: '#3B2A20', fontSize: 22, fontWeight: '700' },
  button: { minHeight: 56, backgroundColor: '#B5451B', borderRadius: 10, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16, marginTop: 12 },
  buttonText: { color: '#FFF8EE', fontSize: 18, fontWeight: '700' },
});
