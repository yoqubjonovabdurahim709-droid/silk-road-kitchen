import type { MenuItem } from './menu';

export type PreOrderDraftItem = {
  menuItem: MenuItem;
  quantity: number;
};

export type PreOrderDraft = {
  bookingId: number;
  items: PreOrderDraftItem[];
};

export type CookingStartTime = {
  date: string;
  time: string;
};

let activeDraft: PreOrderDraft | null = null;

export function getPreOrderDraft(bookingId: number): PreOrderDraft | null {
  return activeDraft?.bookingId === bookingId ? activeDraft : null;
}

export function clearPreOrderDraft(bookingId: number) {
  if (activeDraft?.bookingId === bookingId) activeDraft = null;
}

export function addToPreOrder(bookingId: number, menuItem: MenuItem, quantity: number) {
  if (!activeDraft || activeDraft.bookingId !== bookingId) {
    activeDraft = { bookingId, items: [] };
  }

  activeDraft.items.push({ menuItem, quantity });
}

export function getPreOrderTotal(draft: PreOrderDraft): number {
  return draft.items.reduce((total, item) => total + item.menuItem.price * item.quantity, 0);
}

export function calculateStartCookingTime(
  date: string,
  time: string,
  items: PreOrderDraftItem[],
): CookingStartTime {
  const [year, month, day] = date.split('-').map(Number);
  const [hour, minute] = time.split(':').map(Number);
  const bookingDateTime = new Date(year, month - 1, day, hour, minute);
  const longestPreparation = Math.max(...items.map((item) => item.menuItem.prepMinutes));
  bookingDateTime.setMinutes(bookingDateTime.getMinutes() - longestPreparation);

  return {
    date: `${bookingDateTime.getFullYear()}-${String(bookingDateTime.getMonth() + 1).padStart(2, '0')}-${String(bookingDateTime.getDate()).padStart(2, '0')}`,
    time: `${String(bookingDateTime.getHours()).padStart(2, '0')}:${String(bookingDateTime.getMinutes()).padStart(2, '0')}`,
  };
}
