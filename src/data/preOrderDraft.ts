import type { MenuItem } from './menu';

export type PreOrderDraftItem = {
  menuItem: MenuItem;
  quantity: number;
};

export type PreOrderDraft = {
  bookingId: number;
  items: PreOrderDraftItem[];
};

let activeDraft: PreOrderDraft | null = null;

export function getPreOrderDraft(bookingId: number): PreOrderDraft | null {
  return activeDraft?.bookingId === bookingId ? activeDraft : null;
}

export function addToPreOrder(bookingId: number, menuItem: MenuItem, quantity: number) {
  if (!activeDraft || activeDraft.bookingId !== bookingId) {
    activeDraft = { bookingId, items: [] };
  }

  activeDraft.items.push({ menuItem, quantity });
}
