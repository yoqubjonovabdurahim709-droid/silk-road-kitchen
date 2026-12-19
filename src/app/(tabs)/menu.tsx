import { useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { formatPrice, menuItems, type MenuCategory } from '../../data/menu';
import { getPreOrderDraft } from '../../data/preOrderDraft';

const categories: MenuCategory[] = ['Plov', 'Salads', 'Drinks'];

export default function MenuScreen() {
  const { bookingId } = useLocalSearchParams<{ bookingId?: string }>();
  const numericBookingId = bookingId ? Number(bookingId) : null;
  const draft = numericBookingId === null ? null : getPreOrderDraft(numericBookingId);
  const [message, setMessage] = useState('');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Menu</Text>
      {message ? <Text accessibilityLiveRegion="polite" style={styles.notice}>{message}</Text> : null}
      {bookingId && draft && draft.items.length > 0 ? (
        <TouchableOpacity
          accessibilityRole="button"
          style={styles.preOrderButton}
          onPress={() => router.push({ pathname: '/pre-order', params: { bookingId } })}>
          <Text style={styles.preOrderButtonText}>Pre-order ({draft.items.length})</Text>
        </TouchableOpacity>
      ) : null}
      {categories.map((category) => (
        <View key={category} style={styles.category}>
          <Text style={styles.categoryTitle}>{category}</Text>
          {menuItems.filter((item) => item.category === category).map((item) => (
            <View key={item.name} style={styles.itemRow}>
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel={`View ${item.name} details`}
                style={styles.itemInfo}
                onPress={() => router.push({ pathname: '/dish-details', params: { name: item.name, bookingId } })}>
                <View style={styles.photo}><Text style={styles.photoText}>Photo</Text></View>
                <View style={styles.itemText}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.price}>{formatPrice(item.price)}</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel={`Pre-order ${item.name}`}
                style={styles.addButton}
                onPress={() => setMessage('Pre-order coming soon')}>
                <Text style={styles.addButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF8EE' },
  content: { padding: 20, paddingBottom: 36 },
  title: { color: '#3B2A20', fontSize: 32, fontWeight: '700', marginBottom: 12 },
  notice: { color: '#B5451B', fontSize: 18, marginBottom: 12 },
  preOrderButton: { minHeight: 56, backgroundColor: '#B5451B', borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  preOrderButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  category: { marginTop: 12 },
  categoryTitle: { color: '#3B2A20', fontSize: 24, fontWeight: '700', marginBottom: 10 },
  itemRow: { minHeight: 104, flexDirection: 'row', alignItems: 'center', marginBottom: 10, padding: 8, borderRadius: 12, backgroundColor: '#FFFFFF' },
  itemInfo: { flex: 1, flexDirection: 'row', alignItems: 'center', minHeight: 72 },
  photo: { width: 76, height: 72, borderRadius: 8, backgroundColor: '#F0E1D0', alignItems: 'center', justifyContent: 'center' },
  photoText: { color: '#3B2A20', fontSize: 18 },
  itemText: { flex: 1, paddingHorizontal: 12, gap: 6 },
  itemName: { color: '#3B2A20', fontSize: 18, fontWeight: '600' },
  price: { color: '#3B2A20', fontSize: 18 },
  addButton: { width: 56, height: 56, alignItems: 'center', justifyContent: 'center', borderRadius: 28, backgroundColor: '#B5451B' },
  addButtonText: { color: '#FFFFFF', fontSize: 30, lineHeight: 34 },
});
