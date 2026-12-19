import AsyncStorage from '@react-native-async-storage/async-storage';
import { RestaurantTable, tables } from './tables';
import { calculateStartCookingTime, getPreOrderTotal, type CookingStartTime, type PreOrderDraft, type PreOrderDraftItem } from './preOrderDraft';

export type PreOrder = {
  items: PreOrderDraftItem[];
  total: number;
  startCookingTime: CookingStartTime;
};

export type Customer = {
  name: string;
  phone: string;
};

export type Booking = {
  id: number;
  date: string;
  time: string;
  guests: number;
  status: 'requested' | 'confirmed' | 'cancelled';
  customer: Customer;
  tableNumber: number;
  preOrder?: PreOrder;
};

export function isAtLeastTwoHoursAway(date: string, time: string, now = new Date()): boolean {
  const bookingDateTime = new Date(`${date}T${time}:00`);
  return bookingDateTime.getTime() - now.getTime() >= 2 * 60 * 60 * 1000;
}

const BOOKINGS_KEY = 'silk-road-bookings';
const CUSTOMER_KEY = 'silk-road-customer';
const COUNTER_KEY = 'silk-road-booking-counter';

export async function getBookings(): Promise<Booking[]> {
  const savedBookings = await AsyncStorage.getItem(BOOKINGS_KEY);
  return savedBookings ? (JSON.parse(savedBookings) as Booking[]) : [];
}

export async function getBooking(bookingId: number): Promise<Booking | null> {
  const bookings = await getBookings();
  return bookings.find((booking) => booking.id === bookingId) ?? null;
}

export async function confirmBookingWithPreOrder(bookingId: number, draft: PreOrderDraft): Promise<Booking> {
  const bookings = await getBookings();
  const bookingIndex = bookings.findIndex((booking) => booking.id === bookingId);
  const booking = bookings[bookingIndex];

  if (!booking || booking.status !== 'requested' || booking.preOrder) {
    throw new Error('This booking cannot be confirmed with a pre-order.');
  }
  if (!isAtLeastTwoHoursAway(booking.date, booking.time)) {
    throw new Error('This booking is less than two hours away, so its pre-order cannot be confirmed.');
  }
  if (draft.bookingId !== bookingId || draft.items.length === 0) {
    throw new Error('This pre-order does not match the selected booking.');
  }

  const preOrder: PreOrder = {
    items: draft.items,
    total: getPreOrderTotal(draft),
    startCookingTime: calculateStartCookingTime(booking.date, booking.time, draft.items),
  };
  const confirmedBooking: Booking = { ...booking, status: 'confirmed', preOrder };
  const updatedBookings = [...bookings];
  updatedBookings[bookingIndex] = confirmedBooking;
  await AsyncStorage.setItem(BOOKINGS_KEY, JSON.stringify(updatedBookings));

  return confirmedBooking;
}

export async function getSavedCustomer(): Promise<Customer | null> {
  const savedCustomer = await AsyncStorage.getItem(CUSTOMER_KEY);
  return savedCustomer ? (JSON.parse(savedCustomer) as Customer) : null;
}

export async function findFreeTable(
  date: string,
  time: string,
  guests: number,
): Promise<RestaurantTable | null> {
  const bookings = await getBookings();
  const occupiedTables = bookings
    .filter((booking) => booking.date === date && booking.time === time && booking.status !== 'cancelled')
    .map((booking) => booking.tableNumber);

  return tables
    .filter((table) => table.seats >= guests && !occupiedTables.includes(table.number))
    .sort((first, second) => first.seats - second.seats)[0] ?? null;
}

export async function findAvailableTimes(date: string, guests: number): Promise<string[]> {
  const times: string[] = [];
  for (let hour = 12; hour <= 22; hour += 1) {
    const time = `${String(hour).padStart(2, '0')}:00`;
    if (await findFreeTable(date, time, guests)) times.push(time);
  }
  return times;
}

export async function createBooking(
  details: Customer,
  date: string,
  time: string,
  guests: number,
  tableNumber: number,
): Promise<number> {
  const storedCounter = await AsyncStorage.getItem(COUNTER_KEY);
  const bookingId = storedCounter ? Number(storedCounter) : 1001;
  const booking: Booking = {
    id: bookingId,
    date,
    time,
    guests,
    status: 'requested',
    customer: details,
    tableNumber,
  };
  const bookings = await getBookings();

  await AsyncStorage.multiSet([
    [BOOKINGS_KEY, JSON.stringify([...bookings, booking])],
    [CUSTOMER_KEY, JSON.stringify(details)],
    [COUNTER_KEY, String(bookingId + 1)],
  ]);

  return bookingId;
}
