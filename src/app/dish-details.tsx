import { useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { formatPrice, menuItems } from '../data/menu';
import { addToPreOrder } from '../data/preOrderDraft';

export default function DishDetailsScreen() {
  const { name, bookingId } = useLocalSearchParams<{ name: string; bookingId?: string }>();
  const item = menuItems.find((menuItem) => menuItem.name === name);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');

  if (!item) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Dish not found</Text>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.primaryButtonText}>Back to Menu</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TouchableOpacity accessibilityRole="button" style={styles.backLink} onPress={() => router.back()}>
        <Text style={styles.backLinkText}>‹  Back to Menu</Text>
      </TouchableOpacity>
      <View style={styles.photo}><Text style={styles.photoText}>Photo</Text></View>
      <Text style={styles.title}>{item.name}</Text>
      <Text style={styles.description}>{item.description}</Text>
      <Text style={styles.price}>{formatPrice(item.price)}</Text>
      <Text style={styles.prepTime}>Preparation time: {item.prepMinutes} minutes</Text>
      <Text style={styles.quantityLabel}>Quantity</Text>
      <View style={styles.quantityRow}>
        <TouchableOpacity accessibilityRole="button" accessibilityLabel="Decrease quantity" style={styles.quantityButton} onPress={() => setQuantity((current) => Math.max(1, current - 1))}>
          <Text style={styles.quantityButtonText}>−</Text>
        </TouchableOpacity>
        <Text style={styles.quantity}>{quantity}</Text>
        <TouchableOpacity accessibilityRole="button" accessibilityLabel="Increase quantity" style={styles.quantityButton} onPress={() => setQuantity((current) => current + 1)}>
          <Text style={styles.quantityButtonText}>+</Text>
        </TouchableOpacity>
      </View>
      {message ? <Text accessibilityLiveRegion="polite" style={styles.notice}>{message}</Text> : null}
      <TouchableOpacity accessibilityRole="button" style={styles.primaryButton} onPress={() => {
        if (!bookingId) {
          setMessage('Book a table before starting a pre-order.');
          return;
        }
        addToPreOrder(Number(bookingId), item, quantity);
        router.replace({ pathname: '/(tabs)/menu', params: { bookingId, refresh: String(Date.now()) } });
      }}>
        <Text style={styles.primaryButtonText}>Add to pre-order</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF8EE' },
  content: { padding: 20, paddingBottom: 36 },
  backLink: { minHeight: 56, justifyContent: 'center', alignSelf: 'flex-start' },
  backLinkText: { color: '#B5451B', fontSize: 18, fontWeight: '600' },
  photo: { width: '100%', height: 190, backgroundColor: '#F0E1D0', borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  photoText: { color: '#3B2A20', fontSize: 20 },
  title: { color: '#3B2A20', fontSize: 30, fontWeight: '700', marginBottom: 12 },
  description: { color: '#3B2A20', fontSize: 18, lineHeight: 27, marginBottom: 16 },
  price: { color: '#3B2A20', fontSize: 22, fontWeight: '700', marginBottom: 8 },
  prepTime: { color: '#3B2A20', fontSize: 18, marginBottom: 24 },
  quantityLabel: { color: '#3B2A20', fontSize: 18, fontWeight: '600', marginBottom: 8 },
  quantityRow: { flexDirection: 'row', alignItems: 'center', gap: 20, marginBottom: 18 },
  quantityButton: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#B5451B', alignItems: 'center', justifyContent: 'center' },
  quantityButtonText: { color: '#FFFFFF', fontSize: 28 },
  quantity: { color: '#3B2A20', fontSize: 22, minWidth: 24, textAlign: 'center' },
  notice: { color: '#B5451B', fontSize: 18, marginBottom: 12 },
  primaryButton: { minHeight: 60, backgroundColor: '#B5451B', borderRadius: 10, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 },
  primaryButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  backButton: { minHeight: 60, backgroundColor: '#B5451B', borderRadius: 10, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16, alignSelf: 'flex-start' },
});
