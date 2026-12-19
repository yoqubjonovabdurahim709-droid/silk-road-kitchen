import { useEffect, useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { formatPrice } from '../data/menu';
import { getBooking, isAtLeastTwoHoursAway, type Booking } from '../data/bookings';
import { getPreOrderDraft, getPreOrderTotal } from '../data/preOrderDraft';

export default function PreOrderScreen() {
  const { bookingId } = useLocalSearchParams<{ bookingId?: string }>();
  const draft = bookingId ? getPreOrderDraft(Number(bookingId)) : null;
  const [booking, setBooking] = useState<Booking | null>(null);
  const [tooSoon, setTooSoon] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!bookingId) {
      setLoading(false);
      return;
    }
    getBooking(Number(bookingId)).then((savedBooking) => {
      setBooking(savedBooking);
      setTooSoon(savedBooking ? !isAtLeastTwoHoursAway(savedBooking.date, savedBooking.time) : false);
    }).finally(() => setLoading(false));
  }, [bookingId]);

  if (loading) {
    return <View style={styles.container}><Text style={styles.title}>Loading pre-order…</Text></View>;
  }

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

  if (!booking) {
    return <View style={styles.container}><Text style={styles.title}>Could not find this booking.</Text></View>;
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Pre-order</Text>
      <Text style={styles.bookingText}>Booking #{booking.id} · {booking.date} · {booking.time} · {booking.guests} guests</Text>
      {draft.items.map((orderItem, index) => (
        <View key={`${orderItem.menuItem.name}-${index}`} style={styles.itemRow}>
          <Text style={styles.itemText}>{orderItem.menuItem.name} × {orderItem.quantity}</Text>
          <Text style={styles.itemText}>{formatPrice(orderItem.menuItem.price * orderItem.quantity)}</Text>
        </View>
      ))}
      <Text style={styles.total}>Total: {formatPrice(getPreOrderTotal(draft))}</Text>
      {tooSoon ? <Text accessibilityLiveRegion="polite" style={styles.notice}>This booking is less than two hours away, so a pre-order cannot be confirmed.</Text> : null}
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
  bookingText: { color: '#3B2A20', fontSize: 18 },
  total: { color: '#3B2A20', fontSize: 22, fontWeight: '700' },
  notice: { color: '#B5451B', fontSize: 18 },
  button: { minHeight: 56, paddingHorizontal: 16, backgroundColor: '#B5451B', borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: '#FFF8EE', fontSize: 18, fontWeight: '700' },
});
