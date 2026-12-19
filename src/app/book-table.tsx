import { useEffect, useMemo, useState } from 'react';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { createBooking, Customer, findAvailableTimes, findFreeTable, getBooking, getSavedCustomer, isAtLeastTwoHoursAway } from '../data/bookings';
import { RestaurantTable } from '../data/tables';

const colors = { terracotta: '#B5451B', cream: '#FFF8EE', brown: '#3B2A20', pale: '#F0E1D0' };
const allTimes = Array.from({ length: 11 }, (_, index) => `${String(index + 12).padStart(2, '0')}:00`);

function dateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function makeDates() {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() + index);
    return date;
  });
}

function ActionButton({ label, onPress, secondary = false, disabled = false }: {
  label: string;
  onPress: () => void;
  secondary?: boolean;
  disabled?: boolean;
}) {
  return (
    <TouchableOpacity
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={[styles.actionButton, secondary && styles.secondaryButton, disabled && styles.disabledButton]}>
      <Text style={[styles.actionText, secondary && styles.secondaryText]}>{label}</Text>
    </TouchableOpacity>
  );
}

export default function BookTableScreen() {
  const dates = useMemo(makeDates, []);
  const today = dateKey(dates[0]);
  const initialTimes = allTimes.filter((time) => {
    const current = new Date();
    return dateKey(current) !== today || Number(time.slice(0, 2)) > current.getHours();
  });
  const [selectedDate, setSelectedDate] = useState(today);
  const [selectedTime, setSelectedTime] = useState(initialTimes[0] ?? '12:00');
  const [guests, setGuests] = useState(4);
  const [availableTable, setAvailableTable] = useState<RestaurantTable | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [checking, setChecking] = useState(false);
  const [checkedUnavailable, setCheckedUnavailable] = useState(false);
  const [createdBookingNumber, setCreatedBookingNumber] = useState<number | null>(null);
  const [canStartPreOrder, setCanStartPreOrder] = useState(false);
  const [savingBooking, setSavingBooking] = useState(false);

  useEffect(() => {
    getSavedCustomer().then((customer) => {
      if (customer) {
        setName(customer.name);
        setPhone(customer.phone);
      }
    }).catch(() => setMessage('Could not load saved guest details.'));
  }, []);

  const shownTimes = allTimes.filter((time) => {
    if (selectedDate !== today) return true;
    const current = new Date();
    return Number(time.slice(0, 2)) > current.getHours();
  });

  function changeSlot(date: string, time: string) {
    setSelectedDate(date);
    setSelectedTime(time);
    setAvailableTable(null);
    setSuggestions([]);
    setCheckedUnavailable(false);
    setMessage('');
  }

  function changeGuestCount(nextGuests: number) {
    setGuests(nextGuests);
    setAvailableTable(null);
    setSuggestions([]);
    setCheckedUnavailable(false);
    setMessage('');
  }

  async function checkAvailability() {
    setChecking(true);
    setMessage('');
    setAvailableTable(null);
    setSuggestions([]);
    setCheckedUnavailable(false);
    try {
      const table = await findFreeTable(selectedDate, selectedTime, guests);
      if (table) {
        setAvailableTable(table);
      } else {
        const availableTimes = await findAvailableTimes(selectedDate, guests);
        setSuggestions(availableTimes.filter((time) => time !== selectedTime && shownTimes.includes(time)));
        setCheckedUnavailable(true);
      }
    } catch {
      setMessage('Could not check availability. Please try again.');
    } finally {
      setChecking(false);
    }
  }

  async function requestBooking() {
    if (savingBooking) return;
    const customer: Customer = { name: name.trim(), phone: phone.trim() };
    if (!customer.name || !customer.phone) {
      setMessage('Please enter your name and phone number.');
      return;
    }
    if (!availableTable) return;
    setSavingBooking(true);
    try {
      const bookingNumber = await createBooking(customer, selectedDate, selectedTime, guests, availableTable.number);
      setCreatedBookingNumber(bookingNumber);
      setCanStartPreOrder(isAtLeastTwoHoursAway(selectedDate, selectedTime));
      setAvailableTable(null);
      setMessage(`Booking request received. Your booking number is ${bookingNumber}.`);
    } catch {
      setMessage('Could not save your booking. Please try again.');
    } finally {
      setSavingBooking(false);
    }
  }

  async function continueToPreOrder() {
    if (createdBookingNumber === null) return;
    try {
      const booking = await getBooking(createdBookingNumber);
      if (!booking || !isAtLeastTwoHoursAway(booking.date, booking.time)) {
        setCanStartPreOrder(false);
        setMessage('This booking is less than two hours away, so a pre-order cannot be added.');
        return;
      }
      router.push({ pathname: '/(tabs)/menu', params: { bookingId: String(booking.id) } });
    } catch {
      setMessage('Could not load the booking. Please try again.');
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Book a table</Text>

      <Text style={styles.sectionTitle}>Choose a date</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.choiceRow}>
        {dates.map((date, index) => {
          const key = dateKey(date);
          const active = selectedDate === key;
          return (
            <TouchableOpacity key={key} accessibilityRole="button" onPress={() => {
              const firstTime = index === 0
                ? allTimes.find((time) => Number(time.slice(0, 2)) > new Date().getHours()) ?? '12:00'
                : '12:00';
              changeSlot(key, firstTime);
            }} style={[styles.dateChoice, active && styles.choiceActive]}>
              <Text style={[styles.choiceText, active && styles.choiceTextActive]}>{index === 0 ? 'Today' : date.toLocaleDateString('en-US', { weekday: 'short' })}</Text>
              <Text style={[styles.choiceText, active && styles.choiceTextActive]}>{date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <Text style={styles.sectionTitle}>Choose a time</Text>
      <View style={styles.choiceGrid}>
        {shownTimes.map((time) => {
          const active = time === selectedTime;
          return (
            <TouchableOpacity key={time} accessibilityRole="button" onPress={() => changeSlot(selectedDate, time)} style={[styles.timeChoice, active && styles.choiceActive]}>
              <Text style={[styles.choiceText, active && styles.choiceTextActive]}>{time}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={styles.sectionTitle}>Number of guests</Text>
      <View style={styles.guestRow}>
        <TouchableOpacity accessibilityRole="button" accessibilityLabel="Decrease guests" disabled={guests <= 1} onPress={() => changeGuestCount(Math.max(1, guests - 1))} style={[styles.guestButton, guests <= 1 && styles.disabledButton]}>
          <Text style={styles.guestButtonText}>−</Text>
        </TouchableOpacity>
        <Text style={styles.guestCount}>{guests}</Text>
        <TouchableOpacity accessibilityRole="button" accessibilityLabel="Increase guests" disabled={guests >= 8} onPress={() => changeGuestCount(Math.min(8, guests + 1))} style={[styles.guestButton, guests >= 8 && styles.disabledButton]}>
          <Text style={styles.guestButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      <ActionButton label={checking ? 'Checking…' : 'Check availability'} onPress={checkAvailability} disabled={checking || shownTimes.length === 0} />

      {availableTable ? (
        <View style={styles.resultCard}>
          <Text style={styles.resultTitle}>Available at {selectedTime}</Text>
          <Text style={styles.resultText}>Table {availableTable.number} seats {availableTable.seats} guests.</Text>
          <Text style={styles.sectionTitle}>Your details</Text>
          <TextInput accessibilityLabel="Name" placeholder="Name" value={name} onChangeText={setName} style={styles.input} autoCapitalize="words" />
          <TextInput accessibilityLabel="Phone number" placeholder="Phone number" value={phone} onChangeText={setPhone} style={styles.input} keyboardType="phone-pad" />
          <ActionButton label={savingBooking ? 'Saving…' : 'Request booking'} onPress={requestBooking} disabled={savingBooking} />
        </View>
      ) : null}

      {!checking && !availableTable && suggestions.length > 0 ? (
        <View style={styles.resultCard}>
          <Text style={styles.resultTitle}>No suitable table at {selectedTime}</Text>
          <Text style={styles.resultText}>Try another available time:</Text>
          <View style={styles.choiceGrid}>
            {suggestions.map((time) => <ActionButton key={time} label={time} secondary onPress={() => changeSlot(selectedDate, time)} />)}
          </View>
        </View>
      ) : null}

      {!checking && checkedUnavailable && suggestions.length === 0 ? (
        <View style={styles.resultCard}>
          <Text style={styles.resultTitle}>No available times for this party size.</Text>
          <Text style={styles.resultText}>Choose another date or adjust the number of guests.</Text>
        </View>
      ) : null}

      {message ? <Text accessibilityLiveRegion="polite" style={styles.message}>{message}</Text> : null}
      {createdBookingNumber !== null && canStartPreOrder ? (
        <ActionButton
          label="Continue to pre-order"
          onPress={continueToPreOrder}
        />
      ) : null}
      {createdBookingNumber !== null && !canStartPreOrder ? (
        <Text style={styles.message}>This booking is less than two hours away, so a pre-order cannot be added.</Text>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream },
  content: { padding: 20, paddingBottom: 40, gap: 14 },
  title: { color: colors.brown, fontSize: 30, fontWeight: '700', marginBottom: 4 },
  sectionTitle: { color: colors.brown, fontSize: 20, fontWeight: '700', marginTop: 4 },
  choiceRow: { gap: 10, paddingVertical: 4 },
  dateChoice: { minWidth: 100, minHeight: 64, padding: 8, borderRadius: 12, borderWidth: 1, borderColor: colors.terracotta, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.cream },
  choiceGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  timeChoice: { minWidth: 76, minHeight: 56, borderRadius: 10, borderWidth: 1, borderColor: colors.terracotta, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8 },
  choiceActive: { backgroundColor: colors.terracotta },
  choiceText: { color: colors.brown, fontSize: 18 },
  choiceTextActive: { color: colors.cream, fontWeight: '700' },
  guestRow: { flexDirection: 'row', alignItems: 'center', gap: 22 },
  guestButton: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.terracotta },
  guestButtonText: { color: colors.cream, fontSize: 30 },
  guestCount: { color: colors.brown, minWidth: 28, textAlign: 'center', fontSize: 22, fontWeight: '700' },
  actionButton: { minHeight: 56, minWidth: 88, paddingHorizontal: 16, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.terracotta },
  actionText: { color: colors.cream, fontSize: 18, fontWeight: '700' },
  secondaryButton: { backgroundColor: colors.cream, borderColor: colors.terracotta, borderWidth: 2 },
  secondaryText: { color: colors.terracotta },
  disabledButton: { opacity: 0.45 },
  resultCard: { padding: 16, borderRadius: 12, backgroundColor: colors.pale, gap: 12 },
  resultTitle: { color: colors.brown, fontSize: 22, fontWeight: '700' },
  resultText: { color: colors.brown, fontSize: 18 },
  input: { minHeight: 56, borderWidth: 1, borderColor: colors.brown, borderRadius: 10, paddingHorizontal: 14, color: colors.brown, fontSize: 18, backgroundColor: colors.cream },
  message: { color: colors.brown, fontSize: 18, fontWeight: '600' },
});
